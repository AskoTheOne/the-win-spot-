import { createClient } from "@/lib/supabase/server";
import ChoosePlanClient from "./ChoosePlanClient";

export default async function ChoosePlanPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  let userPlan = "none";
  let subscriptionStatus = "inactive";
  let paymentMethod = "card";

  if (user) {
    const { data: profile } = await supabase
      .from("profiles")
      .select("plan_type, subscription_status, payment_method")
      .eq("id", user.id)
      .single();

    if (profile) {
      userPlan = profile.plan_type || "none";
      subscriptionStatus = profile.subscription_status || "inactive";
      paymentMethod = ((profile as Record<string, unknown>).payment_method as string) || "card";
    }
  }

  return (
    <ChoosePlanClient 
      initialPlan={userPlan} 
      subscriptionStatus={subscriptionStatus} 
      paymentMethod={paymentMethod}
    />
  );
}
