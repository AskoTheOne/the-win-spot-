// src/app/admin/onboard/page.tsx
import { createClient } from "@/lib/supabase/server";
import { requireAdmin } from "@/lib/admin";
import { redirect } from "next/navigation";
import ClientForm from "./ClientForm";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

export default async function AdminOnboardingPage() {
  const supabase = await createClient();

  try {
    await requireAdmin(supabase);
  } catch (err: any) {
    if (err.message === "NOT_AUTHENTICATED") redirect("/login");
    redirect("/dashboard"); // NOT_AUTHORIZED
  }

  return (
    <div className="container mx-auto py-10 px-4 min-h-screen flex items-center justify-center">
      <div className="w-full max-w-lg space-y-8">
        <div className="flex flex-col items-center space-y-2">
          <Link href="/admin">
            <Button variant="ghost" size="sm" className="mb-4">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to User List
            </Button>
          </Link>
          <h1 className="text-3xl font-bold tracking-tight">
            Onboard Client
          </h1>
          <p className="text-muted-foreground">
            Create account and assign plan
          </p>
        </div>

        <ClientForm />
      </div>
    </div>
  );
}