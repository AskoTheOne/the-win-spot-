"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Loader2, CheckCircle2, AlertCircle } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { submitPublicTrialRequest } from "@/app/actions/public-trial-request";
import { Logo } from "@/components/ui/logo";
import { ModeToggle } from "@/components/ui/mode-toggle";
import { LanguageSwitcher } from "@/components/ui/language-switcher";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";

export default function FreeTrialPage() {
  const { t, dir } = useLanguage();
  const [isLoading, setIsLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    businessName: "",
    city: "",
    businessType: "",
    businessTypeOther: "",
    challenges: [] as string[],
    biggestChallengeOther: "",
  });

  const businessTypes = [
    { value: "cafe", label: t("ft_type_cafe") },
    { value: "restaurant", label: t("ft_type_restaurant") },
    { value: "store", label: t("ft_type_store") },
    { value: "beauty", label: t("ft_type_beauty") },
    { value: "gym", label: t("ft_type_gym") },
    { value: "other", label: t("ft_type_other") },
  ];

  const challengeOptions = [
    { value: "retention", label: t("ft_chal_retention") },
    { value: "google", label: t("ft_chal_google") },
    { value: "data", label: t("ft_chal_data") },
    { value: "followers", label: t("ft_chal_followers") },
    { value: "other", label: t("ft_chal_other") },
  ];

  const handleBusinessTypeChange = (value: string) => {
    if (value !== "other") {
      setFormData((prev) => ({ ...prev, businessType: value, businessTypeOther: "" }));
    } else {
      setFormData((prev) => ({ ...prev, businessType: value }));
    }
  };

  const handleChallengeToggle = (value: string) => {
    setFormData((prev) => {
      const current = prev.challenges;
      if (current.includes(value)) {
        return {
          ...prev,
          challenges: current.filter((c) => c !== value),
          // Clear the "other" text if unchecking "other"
          ...(value === "other" ? { biggestChallengeOther: "" } : {}),
        };
      }
      return { ...prev, challenges: [...current, value] };
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    // Build the final businessType field
    const finalBusinessType =
      formData.businessType === "other" && formData.businessTypeOther
        ? `Other: ${formData.businessTypeOther}`
        : formData.businessType;

    // Build the final challenges array
    const finalChallenges = formData.challenges.map((c) =>
      c === "other" && formData.biggestChallengeOther
        ? `Other: ${formData.biggestChallengeOther}`
        : c
    );

    const result = await submitPublicTrialRequest({
      fullName: formData.fullName,
      phone: formData.phone,
      businessName: formData.businessName,
      city: formData.city,
      businessType: finalBusinessType,
      challenges: finalChallenges,
    });

    if (result.success) {
      setSuccess(true);
      setFormData({
        fullName: "",
        phone: "",
        businessName: "",
        city: "",
        businessType: "",
        businessTypeOther: "",
        challenges: [] as string[],
        biggestChallengeOther: "",
      });
    } else {
      setError(result.message || t("ft_error"));
    }
    
    setIsLoading(false);
  };

  return (
    <div dir={dir} className="min-h-screen bg-background flex flex-col items-center justify-center p-4 relative font-sans">
      {/* Background Effects */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl dark:bg-purple-600/20" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl dark:bg-blue-600/20" />
      </div>

      {/* Top Navigation Bar */}
      <div className="absolute top-4 left-4 right-4 flex justify-between items-center z-20">
        <Link
          href="/"
          className="text-muted-foreground hover:text-foreground transition-colors flex items-center gap-2 text-sm font-medium"
        >
          <ArrowLeft className="w-4 h-4" />
          {t("ft_back")}
        </Link>
        <div className="flex items-center gap-2">
          <LanguageSwitcher />
          <ModeToggle />
        </div>
      </div>

      {/* Logo */}
      <Logo className="relative z-10 mt-12 mb-8 flex items-center gap-2 group text-3xl" />

      {/* Main Form Card */}
      <Card className="relative z-10 w-full max-w-xl bg-card border-border shadow-2xl">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl font-bold">{t("ft_title")}</CardTitle>
          <CardDescription className="text-base mt-2">
            {t("ft_subtitle")}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {success ? (
            <div className="flex flex-col items-center justify-center py-12 text-center space-y-4">
              <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center">
                <CheckCircle2 className="w-8 h-8 text-green-500" />
              </div>
              <h3 className="text-2xl font-bold text-foreground">
                {t("ft_success")}
              </h3>
              <Link href="/">
                <Button variant="outline" className="mt-4">
                  {t("ft_return_home")}
                </Button>
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {error && (
                <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-4 text-red-500 text-sm flex items-center gap-3">
                  <AlertCircle className="w-5 h-5 flex-shrink-0" />
                  {error}
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Full Name */}
                <div className="space-y-2">
                  <Label htmlFor="fullName">{t("ft_full_name")} *</Label>
                  <Input
                    id="fullName"
                    required
                    value={formData.fullName}
                    onChange={(e) =>
                      setFormData({ ...formData, fullName: e.target.value })
                    }
                    className="bg-background border-input"
                  />
                </div>

                {/* Phone */}
                <div className="space-y-2">
                  <Label htmlFor="phone">{t("ft_phone")} *</Label>
                  <Input
                    id="phone"
                    required
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                    className="bg-background border-input"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Business Name */}
                <div className="space-y-2">
                  <Label htmlFor="businessName">{t("ft_business_name")}</Label>
                  <Input
                    id="businessName"
                    value={formData.businessName}
                    onChange={(e) =>
                      setFormData({ ...formData, businessName: e.target.value })
                    }
                    className="bg-background border-input"
                  />
                </div>

                {/* City */}
                <div className="space-y-2">
                  <Label htmlFor="city">{t("ft_city")}</Label>
                  <Input
                    id="city"
                    value={formData.city}
                    onChange={(e) =>
                      setFormData({ ...formData, city: e.target.value })
                    }
                    className="bg-background border-input"
                  />
                </div>
              </div>

              {/* Business Type */}
              <div className="space-y-3">
                <Label>{t("ft_business_type")}</Label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {businessTypes.map((type) => (
                    <div key={type.value} className="flex items-center space-x-2">
                      <input
                        type="radio"
                        id={type.value}
                        name="businessType"
                        value={type.value}
                        checked={formData.businessType === type.value}
                        onChange={() => handleBusinessTypeChange(type.value)}
                        className="w-4 h-4 text-purple-600 bg-background border-input focus:ring-purple-500 cursor-pointer"
                      />
                      <Label htmlFor={type.value} className="font-normal cursor-pointer">
                        {type.label}
                      </Label>
                    </div>
                  ))}
                </div>
                {/* "Other" text input — shown only when "other" is selected */}
                {formData.businessType === "other" && (
                  <div className="mt-2 animate-in fade-in slide-in-from-top-1 duration-200">
                    <Input
                      id="businessTypeOther"
                      placeholder={t("ft_type_other_placeholder")}
                      value={formData.businessTypeOther}
                      onChange={(e) =>
                        setFormData({ ...formData, businessTypeOther: e.target.value })
                      }
                      className="bg-background border-input"
                    />
                  </div>
                )}
              </div>

              {/* Biggest Challenge */}
              <div className="space-y-3 pt-2 border-t border-border/50">
                <Label>{t("ft_biggest_challenge")}</Label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {challengeOptions.map((opt) => (
                    <div key={opt.value} className="flex items-center space-x-2">
                      <Checkbox
                        id={`chal-${opt.value}`}
                        checked={formData.challenges.includes(opt.value)}
                        onCheckedChange={() => handleChallengeToggle(opt.value)}
                      />
                      <Label htmlFor={`chal-${opt.value}`} className="font-normal cursor-pointer">
                        {opt.label}
                      </Label>
                    </div>
                  ))}
                </div>
                {/* "Other" challenge text input — shown only when "other" checkbox is checked */}
                {formData.challenges.includes("other") && (
                  <div className="mt-2 animate-in fade-in slide-in-from-top-1 duration-200">
                    <Input
                      id="biggestChallengeOther"
                      placeholder={t("ft_chal_other_placeholder")}
                      value={formData.biggestChallengeOther}
                      onChange={(e) =>
                        setFormData({ ...formData, biggestChallengeOther: e.target.value })
                      }
                      className="bg-background border-input"
                    />
                  </div>
                )}
              </div>

              {/* Submit */}
              <Button
                type="submit"
                disabled={isLoading}
                className="w-full h-12 mt-6 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-bold text-lg rounded-xl shadow-lg shadow-purple-900/20"
              >
                {isLoading ? (
                  <span className="flex items-center gap-2">
                    <Loader2 className="w-5 h-5 animate-spin" />
                    {t("ft_submitting")}
                  </span>
                ) : (
                  t("ft_submit")
                )}
              </Button>
            </form>
          )}
        </CardContent>
      </Card>

      {/* Footer */}
      <p className="relative z-10 mt-8 mb-4 text-muted-foreground text-sm">
        © {new Date().getFullYear()} The Win Spot. {t("auth_all_rights_reserved")}
      </p>
    </div>
  );
}
