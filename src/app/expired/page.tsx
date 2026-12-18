import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { AlertCircle } from "lucide-react";

export default function ExpiredPage() {
    return (
        <div className="flex min-h-screen items-center justify-center bg-background p-4">
            <Card className="max-w-md w-full border-red-200 dark:border-red-900 shadow-lg">
                <CardHeader className="text-center">
                    <div className="mx-auto bg-red-100 dark:bg-red-900/20 p-3 rounded-full w-fit mb-4">
                        <AlertCircle className="w-8 h-8 text-red-600 dark:text-red-500" />
                    </div>
                    <CardTitle className="text-2xl font-bold text-red-600 dark:text-red-500">
                        Subscription Expired
                    </CardTitle>
                </CardHeader>
                <CardContent className="text-center space-y-2">
                    <p className="text-muted-foreground">
                        Your subscription plan has expired. To continue using the dashboard and managing your campaigns, please renew your plan.
                    </p>
                    <div className="bg-muted p-3 rounded-md text-sm text-foreground mt-4">
                        <p><strong>Note:</strong> Your active campaigns have been paused.</p>
                    </div>
                </CardContent>
                <CardFooter className="flex flex-col gap-2">
                    <Button asChild className="w-full bg-red-600 hover:bg-red-700 text-white">
                        <Link href="/pricing">Renew Subscription</Link>
                    </Button>
                    <Button variant="ghost" className="w-full" asChild>
                        <Link href="/login">Back to Login</Link>
                    </Button>
                </CardFooter>
            </Card>
        </div>
    );
}
