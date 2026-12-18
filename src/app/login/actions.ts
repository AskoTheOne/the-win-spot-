// src/app/login/actions.ts
"use server";

import { createClient } from "@/lib/supabase/server";
import { ProfilesService } from "@/services/profiles.service";
import { getUserRole } from "@/lib/admin";
import { redirect } from "next/navigation";
import { headers, cookies } from "next/headers";
import { rateLimit, clearRateLimit } from "@/lib/rate-limit";

const LOGIN_MAX = 5;
const LOGIN_WINDOW = 15 * 60 * 1000; // 15 minutes

// Session lengths (in seconds)
const SESSION_REMEMBER_ME = 14 * 24 * 60 * 60; // 14 days
const SESSION_DEFAULT     = 24 * 60 * 60;      // 24 hours

// Names of the two cookies Supabase SSR sets on auth
// (kept generic — Supabase splits the JWT into chunks named like sb-<project>-auth-token,
// sb-<project>-auth-token.0, .1, etc. We rewrite max-age on all of them.)
const SUPABASE_COOKIE_PREFIX = "sb-";

// ── Login action ─────────────────────────────────────────────────

export async function login(formData: FormData) {
  // 1. Get client IP for rate limiting
  const headersList = await headers();
  const ip =
    headersList.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    headersList.get("x-real-ip") ||
    "unknown";

  // 2. Check rate limit
  const rateCheck = await rateLimit("login", ip, LOGIN_MAX, LOGIN_WINDOW);
  if (!rateCheck.allowed) {
    return {
      error: `Too many login attempts. Please try again in ${rateCheck.retryAfterSeconds} seconds.`,
    };
  }

  // 3. Validate input
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;
  const rememberMe = formData.get("rememberMe") === "true";

  if (!email || !password) {
    return { error: "Email and password are required" };
  }

  // Basic email format check
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { error: "Please enter a valid email address" };
  }

  // 4. Authenticate
  const supabase = await createClient();

  const { error } = await supabase.auth.signInWithPassword({
    email: email.trim().toLowerCase(),
    password,
  });

  if (error) {
    // Don't reveal whether the email exists or not
    return { error: "Invalid email or password. Please try again." };
  }

  // 5. Override session-cookie max-age based on Remember Me.
  //    Supabase SSR has just set the auth cookies with its default max-age.
  //    We re-set them with our own max-age to control session length.
  const sessionMaxAge = rememberMe ? SESSION_REMEMBER_ME : SESSION_DEFAULT;
  const cookieStore = await cookies();
  const allCookies = cookieStore.getAll();

  for (const cookie of allCookies) {
    if (cookie.name.startsWith(SUPABASE_COOKIE_PREFIX)) {
      cookieStore.set({
        name: cookie.name,
        value: cookie.value,
        maxAge: sessionMaxAge,
        path: "/",
        httpOnly: false,
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production",
      });
    }
  }

  // 6. Successful auth — clear rate limit for this IP
  clearRateLimit("login", ip);

  // 7. Get user role from profiles table (not from email!)
  const userRole = await getUserRole(supabase);

  if (!userRole) {
    // Edge case: user exists in auth but no profile row
    await supabase.auth.signOut();
    return { error: "Profile not found. Please contact support." };
  }

  // 8. Super admins bypass subscription checks
  if (userRole.isAdmin) {
    redirect("/dashboard");
  }

  // 9. Regular users: check subscription status
  //    Instead of signing out inactive users, redirect them to choose-plan
  try {
    await ProfilesService.checkSubscriptionStatus(supabase);
  } catch (subscriptionError: any) {
    // Don't sign them out — redirect to choose-plan so they can subscribe
    redirect("/choose-plan");
  }

  redirect("/dashboard");
}

// ── Logout action ────────────────────────────────────────────────

export async function logout() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  
  // Explicitly clear all sb- cookies since they were set as HTTP-only
  const cookieStore = await cookies();
  const allCookies = cookieStore.getAll();
  for (const cookie of allCookies) {
    if (cookie.name.startsWith(SUPABASE_COOKIE_PREFIX)) {
      cookieStore.delete(cookie.name);
    }
  }
  
  redirect("/login");
}