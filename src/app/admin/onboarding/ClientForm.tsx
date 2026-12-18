"use client";

import { useFormState, useFormStatus } from "react-dom";
import { createUserAndAssignPlan, type CreateUserState } from "./actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { AlertCircle, Check, Copy, Loader2 } from "lucide-react";
import { useState, useEffect } from "react";
import { toast } from "sonner";

const initialState: CreateUserState = {};

function SubmitButton() {
    const { pending } = useFormStatus();

    return (
        <Button type="submit" className="w-full" disabled={pending}>
            {pending ? (
                <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Creating User...
                </>
            ) : (
                "Create User & Assign Plan"
            )}
        </Button>
    );
}

export default function ClientForm() {
    const [state, formAction] = useFormState(createUserAndAssignPlan, initialState);
    const [copied, setCopied] = useState(false);

    useEffect(() => {
        if (state.success) {
            toast.success("User created successfully!");
        } else if (state.error) {
            toast.error(state.error);
        }
    }, [state]);

    const copyToClipboard = () => {
        if (state.credentials) {
            const text = `Email: ${state.credentials.email}\nPassword: ${state.credentials.password}\nLogin at: https://thewinspot.me/login`;
            navigator.clipboard.writeText(text);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
            toast.info("Credentials copied to clipboard");
        }
    };

    if (state.success && state.credentials) {
        return (
            <Card className="w-full max-w-md mx-auto border-green-500/50 bg-green-500/10 dark:bg-green-900/10">
                <CardHeader>
                    <div className="flex items-center gap-2 text-green-600 dark:text-green-400">
                        <Check className="h-6 w-6" />
                        <CardTitle>Account Created!</CardTitle>
                    </div>
                    <CardDescription>
                        The user has been created and plan assigned successfully.
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="rounded-lg bg-slate-950 p-4 font-mono text-sm space-y-2 border border-slate-800">
                        <div className="flex justify-between">
                            <span className="text-slate-500">Email:</span>
                            <span className="text-slate-200">{state.credentials.email}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-slate-500">Password:</span>
                            <span className="text-slate-200">{state.credentials.password}</span>
                        </div>
                    </div>

                    <Button
                        onClick={copyToClipboard}
                        variant="outline"
                        className="w-full gap-2 border-green-200 hover:bg-green-50 dark:border-green-800 dark:hover:bg-green-900/20"
                    >
                        {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                        {copied ? "Copied!" : "Copy Credentials"}
                    </Button>

                    <Button
                        variant="ghost"
                        className="w-full text-slate-500"
                        onClick={() => window.location.reload()}
                    >
                        Create Another User
                    </Button>
                </CardContent>
            </Card>
        );
    }

    return (
        <Card className="w-full max-w-md mx-auto">
            <CardHeader>
                <CardTitle>Onboard New Client</CardTitle>
                <CardDescription>
                    Create a new user account and manually assign a subscription plan.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <form action={formAction} className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="email">Client Email</Label>
                        <Input
                            id="email"
                            name="email"
                            type="email"
                            placeholder="client@example.com"
                            required
                        />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="name">Business Name</Label>
                        <Input
                            id="name"
                            name="name"
                            type="text"
                            placeholder="Business Name or Client Name"
                            required
                        />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="plan_type">Subscription Plan</Label>
                        <Select name="plan_type" defaultValue="trial" required>
                            <SelectTrigger>
                                <SelectValue placeholder="Select a plan" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="trial">7-Day Free Trial</SelectItem>
                                <SelectItem value="starter_monthly">Starter Monthly (249 MAD)</SelectItem>
                                <SelectItem value="starter_yearly">Starter Yearly (2,490 MAD)</SelectItem>
                                <SelectItem value="growth_monthly">Growth Monthly (349 MAD)</SelectItem>
                                <SelectItem value="growth_yearly">Growth Yearly (3,490 MAD)</SelectItem>
                                <SelectItem value="business_monthly">Business Monthly (449 MAD)</SelectItem>
                                <SelectItem value="business_yearly">Business Yearly (4,490 MAD)</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="password">Custom Password (Optional)</Label>
                        <Input
                            id="password"
                            name="password"
                            type="text"
                            placeholder="Leave empty to auto-generate"
                        />
                        <p className="text-xs text-muted-foreground">
                            If left empty, a secure random password will be generated.
                        </p>
                    </div>

                    {state.error && (
                        <div className="p-3 rounded-lg bg-red-500/10 text-red-500 text-sm flex items-center gap-2">
                            <AlertCircle className="h-4 w-4" />
                            {state.error}
                        </div>
                    )}

                    <SubmitButton />
                </form>
            </CardContent>
        </Card>
    );
}
