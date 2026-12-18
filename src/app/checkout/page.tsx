// src/app/checkout/page.tsx
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import CheckoutClient from "./CheckoutClient";

export const dynamic = "force-dynamic";

export default async function CheckoutPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect("/register");
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("plan_type, subscription_status")
    .eq("id", user.id)
    .single();

  const userPlan = profile?.plan_type || "none";
  const subscriptionStatus = profile?.subscription_status || "inactive";

  return (
    <CheckoutClient 
      user={user}
      initialPlan={userPlan}
      subscriptionStatus={subscriptionStatus}
    />
  );
}
