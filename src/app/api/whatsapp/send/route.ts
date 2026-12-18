import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';

export const runtime = 'nodejs'; // Use nodejs runtime to ensure fetch/supabase stability

function generateRedemptionCode(): string {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let result = '';
    for (let i = 0; i < 6; i++) {
        result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return `WIN-${result}`;
}

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const { phone, prizeName, campaignId, campaignName, gameType } = body;

        if (!phone || !prizeName || !campaignId) {
            return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
        }

        const supabase = await createClient();

        // Check if lead already exists for this phone/campaign to prevent duplicate prizes
        const { data: existingWin, error: checkError } = await supabase
            .from("leads")
            .select("id")
            .eq("campaign_id", campaignId)
            .eq("phone", phone)
            .not("prize_won", "is", null)
            .limit(1)
            .maybeSingle();

        if (existingWin) {
            return NextResponse.json({ error: "This phone number has already claimed a prize for this campaign." }, { status: 400 });
        }

        const code = generateRedemptionCode();
        
        // Define message payload for WhatsApp
        const token = process.env.WHATSAPP_TOKEN;
        const phoneId = process.env.WHATSAPP_PHONE_NUMBER_ID;
        
        if (!token || !phoneId) {
            console.warn("WhatsApp credentials not configured! Skipping actual delivery for local testing.");
            // Optionally, you might want to return an error here in production if variables are mandatory.
        }

        // The text message
        const textMessage = `🎉 *You won: ${prizeName}!*\n\nYour redemption code: *${code}*\n\nShow this message to the staff at ${campaignName} to claim your prize.\n\n_Powered by The Win Spot_`;

        // Send via WhatsApp
        if (token && phoneId) {
            // WhatsApp Meta Cloud API URL
            const url = `https://graph.facebook.com/v18.0/${phoneId}/messages`;

            const waResponse = await fetch(url, {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    messaging_product: "whatsapp",
                    recipient_type: "individual",
                    to: phone.replace('+', ''), // WhatsApp requires phone number without '+'
                    type: "text",
                    text: {
                        preview_url: false,
                        body: textMessage
                    }
                })
            });

            if (!waResponse.ok) {
                const errorData = await waResponse.json();
                console.error("WhatsApp API Error:", errorData);
                return NextResponse.json(
                    { error: "We couldn't reach this number on WhatsApp. Please check and try again.", details: errorData },
                    { status: 400 }
                );
            }
        }

        // Insert lead with redemption code and whatsapp_delivered: true
        const { error: insertError } = await supabase.from("leads").insert({
            phone: phone,
            prize_won: prizeName,
            game_played: gameType === "spin_wheel" ? "Spin to Win" : "Scratch & Win",
            campaign_id: campaignId,
            redemption_code: code,
            whatsapp_delivered: true
        });

        if (insertError) {
            console.error("Database insert error:", insertError);
            return NextResponse.json({ error: "Failed to save lead information." }, { status: 500 });
        }

        return NextResponse.json({ success: true, code });

    } catch (error: any) {
        console.error("WhatsApp Route Error:", error);
        return NextResponse.json({ error: error.message || "Internal Server Error" }, { status: 500 });
    }
}
