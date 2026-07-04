import { NextRequest, NextResponse } from "next/server";
import { validateLeadForm, type LeadFormData } from "@/lib/validation";
import { sendLeadEventServerSide } from "@/lib/metaConversionsApi";

// Runs server-side only. Receives the lead form payload, validates it again,
// forwards it to the Make.com webhook (WEBHOOK_URL), and fires the Meta
// Conversions API "Lead" event — all before responding to the client.

interface LeadRequestBody extends LeadFormData {
  eventId: string;
  fbp?: string;
  fbc?: string;
  pageUrl?: string;
}

export async function POST(request: NextRequest) {
  let payload: LeadRequestBody;

  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const errors = validateLeadForm(payload);
  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ error: "Validation failed.", errors }, { status: 400 });
  }

  if (!payload.eventId) {
    return NextResponse.json({ error: "Missing eventId." }, { status: 400 });
  }

  const clientIp =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    request.headers.get("x-real-ip") ??
    undefined;
  const userAgent = request.headers.get("user-agent") ?? undefined;

  const webhookUrl = process.env.WEBHOOK_URL;

  const [webhookResult, conversionsApiResult] = await Promise.allSettled([
    webhookUrl
      ? fetch(webhookUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: payload.name,
            phone: payload.phone,
            city: payload.city,
            projectType: payload.projectType,
            budgetRange: payload.budgetRange ?? "",
            source: "landing-page",
            submittedAt: new Date().toISOString(),
          }),
        })
      : Promise.resolve(null),
    sendLeadEventServerSide({
      eventId: payload.eventId,
      eventSourceUrl: payload.pageUrl ?? request.headers.get("referer") ?? "",
      phone: payload.phone,
      clientIp,
      userAgent,
      fbp: payload.fbp,
      fbc: payload.fbc,
    }),
  ]);

  if (!webhookUrl) {
    // Always log this server-side (never client-visible) — silencing it in
    // production makes a missing env var indistinguishable from a working
    // webhook, since the client always gets { ok: true } either way.
    console.warn("[api/lead] WEBHOOK_URL not set — skipped forwarding to Make.com.");
  }

  if (webhookResult.status === "rejected") {
    console.error("[api/lead] Webhook forwarding failed:", webhookResult.reason);
  } else if (webhookResult.value && !webhookResult.value.ok) {
    const body = await webhookResult.value.text().catch(() => "");
    console.error(
      `[api/lead] Webhook responded with ${webhookResult.value.status}:`,
      body
    );
  }
  if (conversionsApiResult.status === "rejected") {
    console.error("[api/lead] Conversions API call failed:", conversionsApiResult.reason);
  }

  // We still return success to the user as long as we accepted the lead —
  // losing the webhook/CAPI call shouldn't block their confirmation message.
  // Both failures are logged above for follow-up.
  return NextResponse.json({ ok: true });
}
