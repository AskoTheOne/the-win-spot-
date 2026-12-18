"use server";

import { createClient as createServerClient } from "@/lib/supabase/server";
import { createClient } from "@supabase/supabase-js";
import { revalidatePath } from "next/cache";

/**
 * Server action to completely delete a user's account and data.
 * Requires the SUPABASE_SERVICE_ROLE_KEY to delete the auth user record.
 */
export async function deleteAccountAction() {
    try {
        const supabase = await createServerClient();
        
        // 1. Verify caller is authenticated
        const { data: { user }, error: authError } = await supabase.auth.getUser();
        
        if (authError || !user) {
            return { success: false, error: "Not authenticated" };
        }

        // 2. Initialize the admin client to bypass RLS and delete auth user
        const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
        if (!serviceRoleKey) {
            console.error("Missing SUPABASE_SERVICE_ROLE_KEY");
            return { success: false, error: "Server configuration error" };
        }

        const supabaseAdmin = createClient(
            process.env.NEXT_PUBLIC_SUPABASE_URL!,
            serviceRoleKey,
            {
                auth: {
                    autoRefreshToken: false,
                    persistSession: false,
                },
            }
        );

        // Optional: Manual cleanup of child records.
        // Assuming ON DELETE CASCADE in db, deleting the auth user will cascade to profiles, campaigns, leads, etc.
        // But if un-confident about cascade, you can manually delete them here first using supabaseAdmin.

        // 3. Delete the auth user
        const { error: deleteError } = await supabaseAdmin.auth.admin.deleteUser(user.id);

        if (deleteError) {
            console.error("Error deleting user:", deleteError);
            return { success: false, error: deleteError.message };
        }

        return { success: true };
    } catch (error: any) {
        console.error("Delete account error:", error);
        return { success: false, error: error.message || "An unexpected error occurred" };
    }
}
