// src/components/CheckoutButton.tsx
"use client";

import { Button } from "@/components/ui/button";
import { buildCheckoutUrl } from "@/lib/lemonsqueezy";
import { type PaidPlanType } from "@/lib/plan-config";
import { createBrowserClient } from "@supabase/ssr";
import { useRouter } from "next/navigation";
import { useState, useCallback } from "react";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import { useLanguage } from "@/context/LanguageContext";

interface CheckoutButtonProps {
  planType: PaidPlanType;
  children: React.ReactNode;
  className?: string;
}

/**
 * Dynamic checkout button that:
 * 1. Checks if the user is logged in
 * 2. Builds a Lemon Squeezy checkout URL with user_id baked in
 * 3. Opens the checkout in a new tab
 *
 * If the user is NOT logged in, redirects to /register
 */
export default function CheckoutButton({
  planType,
  children,
  className,
}: CheckoutButtonProps) {
  const router = useRouter();
  const { t } = useLanguage();
  const [loading, setLoading] = useState(false);

  const handleClick = useCallback(async () => {
    setLoading(true);
    try {
      const supabase = createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
      );

      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        // Not logged in — send to register so they can create an account first
        router.push("/register");
        return;
      }

      router.push(`/checkout?plan=${planType}`);
    } catch (err) {
      console.error("Checkout error:", err);
    } finally {
      setLoading(false);
    }
  }, [planType, router, t]);

  return (
    <Button onClick={handleClick} disabled={loading} className={className}>
      {loading ? (
        <span className="flex items-center gap-2">
          <Loader2 className="w-4 h-4 animate-spin" />
          {t("checkout_btn_loading")}
        </span>
      ) : (
        children
      )}
    </Button>
  );
}