// src/app/api/billing/portal/route.ts
import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/client";
import { cookies } from "next/headers";
import { createServerClient } from "@supabase/ssr";

export async function GET() {
  try {
    const cookieStore = cookies();
    const supabase = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      { cookies: { get: (name) => cookieStore.get(name)?.value } }
    );

    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    // Get their lemon squeezy customer ID from profiles
    const { data: profile } = await supabase
      .from("profiles")
      .select("lemonsqueezy_customer_id")
      .eq("id", user.id)
      .single();

    if (!profile?.lemonsqueezy_customer_id) {
      return NextResponse.json({ error: "No active subscription found" }, { status: 404 });
    }

    // Call LemonSqueezy API to get portal URL
    const res = await fetch(
      `https://api.lemonsqueezy.com/v1/customers/${profile.lemonsqueezy_customer_id}`,
      {
        headers: {
          Authorization: `Bearer ${process.env.LEMONSQUEEZY_API_KEY}`,
          Accept: "application/vnd.api+json",
        },
      }
    );

    if (!res.ok) {
      return NextResponse.json({ error: "Failed to fetch portal URL" }, { status: 500 });
    }

    const json = await res.json();
    const portalUrl = json.data?.attributes?.urls?.customer_portal;

    if (!portalUrl) {
      return NextResponse.json({ error: "Portal URL not available" }, { status: 404 });
    }

    return NextResponse.json({ url: portalUrl });
  } catch (error: any) {
    console.error("[Billing Portal] Error:", error);
    return NextResponse.json({ error: "Failed to open billing portal" }, { status: 500 });
  }
}
