import { redirect } from "next/navigation";
import { getCampaignAnalytics } from "@/app/actions/get-campaign-analytics";
import CampaignAnalyticsClient from "./CampaignAnalyticsClient";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function CampaignDetailPage({ params }: PageProps) {
  const { id } = await params;

  const data = await getCampaignAnalytics(id);

  if (!data) {
    redirect("/dashboard/campaigns");
  }

  return <CampaignAnalyticsClient data={data} />;
}
