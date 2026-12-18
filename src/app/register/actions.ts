// src/app/register/actions.ts
"use server";

import { createClient } from "@/lib/supabase/server";
import { createClient as createAdminClient } from "@supabase/supabase-js";
import { redirect } from "next/navigation";
import { headers } from "next/headers";
import { rateLimit } from "@/lib/rate-limit";

const REGISTER_MAX = 5;
const REGISTER_WINDOW = 15 * 60 * 1000; // 15 minutes

const supabaseAdmin = createAdminClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
  { auth: { autoRefreshToken: false, persistSession: false } }
);

export async function register(formData: FormData) {
  // 1. Rate limit by IP
  const headersList = await headers();
  const ip =
    headersList.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    headersList.get("x-real-ip") ||
    "unknown";

  const rateCheck = await rateLimit("register", ip, REGISTER_MAX, REGISTER_WINDOW);
  if (!rateCheck.allowed) {
    return {
      error: `Too many attempts. Please try again in ${rateCheck.retryAfterSeconds} seconds.`,
    };
  }

  // 2. Validate input
  const businessName = (formData.get("businessName") as string)?.trim();
  const email = (formData.get("email") as string)?.trim().toLowerCase();
  const password = formData.get("password") as string;

  if (!businessName || !email || !password) {
    return { error: "All fields are required." };
  }

  if (businessName.length < 2) {
    return { error: "Business name must be at least 2 characters." };
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { error: "Please enter a valid email address." };
  }

  if (password.length < 6) {
    return { error: "Password must be at least 6 characters." };
  }

  // 3. Create user via admin client (auto-confirmed, no email verification needed)
  const { data, error } = await supabaseAdmin.auth.admin.createUser({
    email,
    password,
    email_confirm: true,
    user_metadata: {
      full_name: businessName,
    },
  });

  if (error) {
    if (error.message.includes("already been registered") || error.message.includes("already registered")) {
      return { error: "This email is already registered. Please sign in." };
    }
    return { error: error.message };
  }

  if (!data.user) {
    return { error: "Failed to create account. Please try again." };
  }

  // 4. Create profile with inactive subscription
  const { error: profileError } = await supabaseAdmin
    .from("profiles")
    .upsert({
      id: data.user.id,
      business_name: businessName,
      plan_type: "none",
      subscription_status: "inactive",
      current_period_end: null,
      campaign_limit: 0,
      flyer_credits: 0,
      role: "user",
      onboarding_completed: false,
    }, { onConflict: "id" });

  if (profileError) {
    console.error("Profile creation error:", profileError);
    await supabaseAdmin.auth.admin.deleteUser(data.user.id);
    return { error: `Account setup failed: ${profileError.message}` };
  }

  // 5. Sign in the newly created user so they have a session
  const supabase = await createClient();
  const { error: signInError } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (signInError) {
    console.error("Auto sign-in error:", signInError);
    // User was created but auto-login failed — send to login page
    redirect("/login");
  }

  // 6. Redirect to choose-plan page
  redirect("/choose-plan");
}