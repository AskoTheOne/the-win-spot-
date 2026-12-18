import { getAllUsers } from "@/app/actions/admin-users";
import { UsersTable } from "./UsersTable";
import { UserPlus } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export const dynamic = 'force-dynamic'; // Ensure no caching for admin data

export default async function AdminPage() {
    const { users, error } = await getAllUsers();

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight">Active Users</h2>
                    <p className="text-muted-foreground">Manage subscriptions and access control</p>
                </div>
                <Link href="/admin/onboarding">
                    <Button className="gap-2">
                        <UserPlus className="h-4 w-4" />
                        Add New User
                    </Button>
                </Link>
            </div>

            {error ? (
                <div className="p-4 rounded-md bg-red-50 text-red-500 border border-red-100">
                    Error loading users: {error}
                </div>
            ) : (
                <UsersTable initialUsers={users || []} />
            )}
        </div>
    );
}
