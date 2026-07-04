import { createHash } from "crypto";

// Server-side Meta Conversions API client. Used from app/api/lead/route.ts
// so the "Lead" event is also sent server-to-server — this survives iOS
// tracking prevention / ad blockers that would drop the browser-side pixel.
//
// Requires two env vars (see .env.local.example):
//   NEXT_PUBLIC_META_PIXEL_ID   — same Pixel ID used by the client pixel
//   META_CONVERSIONS_API_TOKEN  — server-only access token, NEVER exposed to the client

const GRAPH_API_VERSION = "v21.0";

function sha256(value: string): string {
  return createHash("sha256").update(value.trim().toLowerCase()).digest("hex");
}

interface SendLeadEventParams {
  eventId: string;
  eventSourceUrl: string;
  phone: string;
  clientIp?: string;
  userAgent?: string;
  fbp?: string;
  fbc?: string;
}

export async function sendLeadEventServerSide(params: SendLeadEventParams) {
  const pixelId = process.env.NEXT_PUBLIC_META_PIXEL_ID;
  const accessToken = process.env.META_CONVERSIONS_API_TOKEN;

  if (!pixelId || !accessToken) {
    if (process.env.NODE_ENV !== "production") {
      console.warn(
        "[MetaConversionsAPI] Skipped — NEXT_PUBLIC_META_PIXEL_ID or META_CONVERSIONS_API_TOKEN not set."
      );
    }
    return { skipped: true };
  }

  // Normalize Indian phone numbers to E.164-ish digits with country code
  // before hashing, per Meta's user_data matching requirements.
  const digitsOnly = params.phone.replace(/\D/g, "");
  const normalizedPhone = digitsOnly.length === 10 ? `91${digitsOnly}` : digitsOnly;

  const body = {
    data: [
      {
        event_name: "Lead",
        event_time: Math.floor(Date.now() / 1000),
        event_id: params.eventId,
        event_source_url: params.eventSourceUrl,
        action_source: "website",
        user_data: {
          ph: [sha256(normalizedPhone)],
          client_ip_address: params.clientIp,
          client_user_agent: params.userAgent,
          fbp: params.fbp,
          fbc: params.fbc,
        },
      },
    ],
  };

  const response = await fetch(
    `https://graph.facebook.com/${GRAPH_API_VERSION}/${pixelId}/events?access_token=${accessToken}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    }
  );

  if (!response.ok) {
    const errorText = await response.text();
    console.error("[MetaConversionsAPI] Request failed:", response.status, errorText);
    return { skipped: false, ok: false };
  }

  return { skipped: false, ok: true };
}
