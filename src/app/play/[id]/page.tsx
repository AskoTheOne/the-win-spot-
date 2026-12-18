import { createClient } from "@/lib/supabase/server";
import { CampaignService } from "@/services/campaigns.service";
import { parseBranding, parseSocialRequirements } from "@/utils/branding.utils";
import { planCanRemoveBranding } from "@/lib/plan-config";
import type { Prize } from "@/types";
import GameEngine from "./GameEngine";

export const revalidate = 0; // Disable caching to fetch fresh data

interface PageProps {
    params: {
        id: string;
    };
}

export default async function PlayPage({ params }: PageProps) {
    try {
        // Fetch campaign with brand preset if linked
        const campaign = await CampaignService.getByIdPublic(params.id);

        // Parse prizes (handle JSON or string)
        const prizes: Prize[] = typeof campaign.prizes === "string"
            ? JSON.parse(campaign.prizes)
            : campaign.prizes || [];

        // Parse social requirements
        const socialRequirements = parseSocialRequirements(campaign.social_requirements);

        // Resolve branding using utility function
        const branding = parseBranding(campaign.branding_override, (campaign as any).brand_preset);

        // Check Owner Subscription Status (Lazy Validation)
        const supabase = await createClient();

        const { data: ownerProfile } = await supabase
            .from("profiles")
            .select("subscription_status, current_period_end, role, plan_type")
            .eq("id", campaign.user_id)
            .single();

        // Determine if owner's plan supports branding removal
        const hideBranding = ownerProfile?.role === 'super_admin'
            ? true
            : planCanRemoveBranding(ownerProfile?.plan_type);

        // Check if campaign is paused or inactive
        if (campaign.status === "paused") {
            return (
                <GameEngine
                    campaignId={params.id}
                    campaignName={campaign.name}
                    gameType={campaign.game_type}
                    prizes={prizes}
                    branding={branding}
                    socialRequirements={socialRequirements}
                    hideBranding={hideBranding}
                    campaignStatus="paused"
                />
            );
        }

        if (ownerProfile) {
            // Super Admin bypass
            if (ownerProfile.role !== 'super_admin') {
                const now = new Date();
                const currentPeriodEnd = new Date(ownerProfile.current_period_end);
                const isExpired = currentPeriodEnd < now;
                const isPaused = ownerProfile.subscription_status !== 'active';

                if (isPaused || isExpired) {
                    // Auto-pause if expired but not yet updated in DB
                    if (isExpired && !isPaused) {
                        await supabase.from("profiles").update({ subscription_status: 'paused' }).eq("id", campaign.user_id);
                        await supabase.from("campaigns").update({ status: 'paused' }).eq("user_id", campaign.user_id).eq("status", "active");
                    }

                    return (
                        <GameEngine
                            campaignId={params.id}
                            campaignName={campaign.name}
                            gameType={campaign.game_type}
                            prizes={prizes}
                            branding={branding}
                            socialRequirements={socialRequirements}
                            hideBranding={hideBranding}
                            campaignStatus="inactive"
                        />
                    );
                }
            }
        }

        // Increment views count
        await CampaignService.incrementViews(campaign.id);

        return (
            <GameEngine
                campaignId={params.id}
                campaignName={campaign.name}
                gameType={campaign.game_type}
                prizes={prizes}
                branding={branding}
                socialRequirements={socialRequirements}
                hideBranding={hideBranding}
                campaignStatus="active"
            />
        );
    } catch (error) {
        return (
            <GameEngine
                campaignId={params.id}
                campaignName=""
                gameType="spin_wheel"
                prizes={[]}
                branding={{ logo_url: null, primary_color: "#8B5CF6", secondary_color: null, accent_color: null }}
                campaignStatus="not_found"
            />
        );
    }
}