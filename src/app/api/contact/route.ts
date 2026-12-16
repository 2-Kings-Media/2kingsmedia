import { Resend } from "resend";
import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

// ── Supabase (server-side, uses service role if available, falls back to anon) ──
function getSupabase() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY ?? process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key || url.includes("your-project")) return null;
  return createClient(url, key);
}

// ── HubSpot — fires and forgets, never blocks form submission ──────────────
async function syncToHubSpot(data: {
  name: string; email: string; phone: string; organization?: string;
  service: string; date?: string; budget?: string;
}) {
  const token = process.env.HUBSPOT_ACCESS_TOKEN;
  if (!token || token.startsWith("pat-na1-placeholder")) return;

  const headers = {
    Authorization: `Bearer ${token}`,
    "Content-Type": "application/json",
  };

  const [first, ...rest] = data.name.trim().split(" ");

  // 1. Create contact (upsert by email)
  let contactId: string | null = null;
  try {
    const r = await fetch("https://api.hubapi.com/crm/v3/objects/contacts", {
      method: "POST",
      headers,
      body: JSON.stringify({
        properties: {
          firstname: first,
          lastname: rest.join(" ") || "",
          email: data.email,
          phone: data.phone,
          company: data.organization ?? "",
        },
      }),
    });
    const json = await r.json();
    contactId = json.id ?? null;

    // If duplicate, HubSpot returns 409 — extract existing ID
    if (!contactId && json.message?.includes("Contact already exists")) {
      const existing = await fetch(
        `https://api.hubapi.com/crm/v3/objects/contacts/${data.email}?idProperty=email`,
        { headers }
      );
      const e = await existing.json();
      contactId = e.id ?? null;
    }
  } catch { /* non-fatal */ }

  // 2. Create deal linked to contact
  try {
    await fetch("https://api.hubapi.com/crm/v3/objects/deals", {
      method: "POST",
      headers,
      body: JSON.stringify({
        properties: {
          dealname: `${data.service} — ${data.name}`,
          pipeline: "default",
          dealstage: "appointmentscheduled",
          closedate: data.date ? new Date(data.date).getTime().toString() : "",
        },
        ...(contactId ? {
          associations: [{
            to: { id: contactId },
            types: [{ associationCategory: "HUBSPOT_DEFINED", associationTypeId: 3 }],
          }],
        } : {}),
      }),
    });
  } catch { /* non-fatal */ }
}

const resend = new Resend(process.env.RESEND_API_KEY);

const ROY_EMAIL = "info@2kingsmedia.com";
// Once 2kingsmedia.com is verified in Resend dashboard → switch to:
// "2 Kings Media <noreply@2kingsmedia.com>"
// Until then, Resend's onboarding domain works for testing:
const FROM_EMAIL = "2 Kings Media <noreply@2kingsmedia.com>";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const {
      service,
      eventType,
      date,
      noDate,
      location,
      duration,
      message,
      name,
      email,
      phone,
      organization,
      budget,
      referral,
    } = body;

    // Validate required fields
    if (!service || !name || !email || !phone) {
      return NextResponse.json({ error: "Missing required fields." }, { status: 400 });
    }

    const dateDisplay = noDate ? "No specific date yet" : (date || "Not provided");

    // ── Save to Supabase ──────────────────────────────────────────────
    const sb = getSupabase();
    if (sb) {
      await sb.from("inquiries").insert({
        service,
        event_type: eventType || null,
        date: date || null,
        no_date: noDate,
        location: location || null,
        duration: duration || null,
        message: message || null,
        name,
        email,
        phone,
        organization: organization || null,
        budget: budget || null,
        referral: referral || null,
        status: "new",
      }).then(({ error }) => {
        if (error) console.error("Supabase insert error:", error.message);
      });
    }

    // ── Sync to HubSpot (non-blocking) ───────────────────────────────
    syncToHubSpot({ name, email, phone, organization, service, date, budget }).catch(() => {});

    // ── Email to Roy ──────────────────────────────────────────────────
    const royHtml = `
<!DOCTYPE html>
<html>
<head><meta charset="UTF-8"></head>
<body style="margin:0;padding:0;background:#0a0a0a;font-family:system-ui,sans-serif;">
  <div style="max-width:600px;margin:0 auto;padding:40px 24px;">

    <div style="margin-bottom:32px;">
      <div style="color:#c9a84c;font-size:11px;font-weight:700;letter-spacing:0.25em;text-transform:uppercase;margin-bottom:10px;">2 Kings Media</div>
      <h1 style="color:#ffffff;font-size:26px;font-weight:700;margin:0 0 6px;">New Booking Request</h1>
      <div style="color:rgba(255,255,255,0.3);font-size:13px;">From ${name}${organization ? ` · ${organization}` : ""}</div>
    </div>

    <div style="background:#161616;border:1px solid rgba(201,168,76,0.15);border-radius:16px;padding:28px;margin-bottom:20px;">
      <div style="color:#c9a84c;font-size:10px;font-weight:700;letter-spacing:0.2em;text-transform:uppercase;margin-bottom:20px;">Project Details</div>
      <table style="width:100%;border-collapse:collapse;">
        <tr>
          <td style="color:rgba(255,255,255,0.35);font-size:12px;padding:9px 0;border-bottom:1px solid rgba(255,255,255,0.05);width:38%;text-transform:uppercase;letter-spacing:0.08em;">Service</td>
          <td style="color:#ffffff;font-size:14px;padding:9px 0;border-bottom:1px solid rgba(255,255,255,0.05);font-weight:600;">${service}</td>
        </tr>
        <tr>
          <td style="color:rgba(255,255,255,0.35);font-size:12px;padding:9px 0;border-bottom:1px solid rgba(255,255,255,0.05);text-transform:uppercase;letter-spacing:0.08em;">Event Type</td>
          <td style="color:#ffffff;font-size:14px;padding:9px 0;border-bottom:1px solid rgba(255,255,255,0.05);">${eventType || "Not specified"}</td>
        </tr>
        <tr>
          <td style="color:rgba(255,255,255,0.35);font-size:12px;padding:9px 0;border-bottom:1px solid rgba(255,255,255,0.05);text-transform:uppercase;letter-spacing:0.08em;">Date</td>
          <td style="color:#ffffff;font-size:14px;padding:9px 0;border-bottom:1px solid rgba(255,255,255,0.05);">${dateDisplay}</td>
        </tr>
        <tr>
          <td style="color:rgba(255,255,255,0.35);font-size:12px;padding:9px 0;border-bottom:1px solid rgba(255,255,255,0.05);text-transform:uppercase;letter-spacing:0.08em;">Location</td>
          <td style="color:#ffffff;font-size:14px;padding:9px 0;border-bottom:1px solid rgba(255,255,255,0.05);">${location || "Not provided"}</td>
        </tr>
        ${duration ? `
        <tr>
          <td style="color:rgba(255,255,255,0.35);font-size:12px;padding:9px 0;border-bottom:1px solid rgba(255,255,255,0.05);text-transform:uppercase;letter-spacing:0.08em;">Duration</td>
          <td style="color:#ffffff;font-size:14px;padding:9px 0;border-bottom:1px solid rgba(255,255,255,0.05);">${duration}</td>
        </tr>` : ""}
        ${budget ? `
        <tr>
          <td style="color:rgba(255,255,255,0.35);font-size:12px;padding:9px 0;text-transform:uppercase;letter-spacing:0.08em;">Budget</td>
          <td style="color:#c9a84c;font-size:14px;padding:9px 0;font-weight:600;">${budget}</td>
        </tr>` : ""}
      </table>
      ${message ? `
      <div style="margin-top:20px;padding-top:20px;border-top:1px solid rgba(255,255,255,0.08);">
        <div style="color:rgba(255,255,255,0.35);font-size:11px;text-transform:uppercase;letter-spacing:0.1em;margin-bottom:10px;">Their Message</div>
        <div style="color:rgba(255,255,255,0.75);font-size:14px;line-height:1.7;">${message}</div>
      </div>` : ""}
    </div>

    <div style="background:#161616;border:1px solid rgba(201,168,76,0.15);border-radius:16px;padding:28px;margin-bottom:28px;">
      <div style="color:#c9a84c;font-size:10px;font-weight:700;letter-spacing:0.2em;text-transform:uppercase;margin-bottom:16px;">Client Info</div>
      <div style="color:#ffffff;font-size:20px;font-weight:700;margin-bottom:4px;">${name}</div>
      ${organization ? `<div style="color:rgba(255,255,255,0.4);font-size:13px;margin-bottom:14px;">${organization}</div>` : `<div style="margin-bottom:14px;"></div>`}
      <a href="mailto:${email}" style="display:block;color:#c9a84c;font-size:14px;text-decoration:none;margin-bottom:6px;">${email}</a>
      <a href="tel:${phone.replace(/\D/g, "")}" style="display:block;color:#c9a84c;font-size:14px;text-decoration:none;">${phone}</a>
      ${referral ? `<div style="margin-top:16px;color:rgba(255,255,255,0.3);font-size:12px;">Found you via: ${referral}</div>` : ""}
    </div>

    <a href="mailto:${email}?subject=Re%3A%20Your%202%20Kings%20Media%20Request&body=Hey%20${encodeURIComponent(name.split(" ")[0])}%2C%0A%0AThanks%20for%20reaching%20out%21%20"
       style="display:inline-block;background:#c9a84c;color:#0a0a0a;padding:16px 32px;border-radius:50px;font-weight:700;font-size:15px;text-decoration:none;">
      Reply to ${name.split(" ")[0]} →
    </a>

    <div style="margin-top:40px;padding-top:24px;border-top:1px solid rgba(255,255,255,0.05);color:rgba(255,255,255,0.2);font-size:11px;">
      Sent from your 2kingsmedia.com contact form
    </div>
  </div>
</body>
</html>`;

    // ── Confirmation email to customer ────────────────────────────────
    const customerHtml = `
<!DOCTYPE html>
<html>
<head><meta charset="UTF-8"></head>
<body style="margin:0;padding:0;background:#0a0a0a;font-family:system-ui,sans-serif;">
  <div style="max-width:600px;margin:0 auto;padding:40px 24px;">

    <div style="margin-bottom:32px;">
      <div style="color:#c9a84c;font-size:11px;font-weight:700;letter-spacing:0.25em;text-transform:uppercase;margin-bottom:10px;">2 Kings Media</div>
      <h1 style="color:#ffffff;font-size:26px;font-weight:700;margin:0 0 10px;">We got your request, ${name.split(" ")[0]}.</h1>
      <p style="color:rgba(255,255,255,0.45);font-size:15px;line-height:1.6;margin:0;">Roy reviews every request personally. You can expect to hear back within 24 hours.</p>
    </div>

    <div style="background:#161616;border:1px solid rgba(201,168,76,0.15);border-radius:16px;padding:28px;margin-bottom:28px;">
      <div style="color:#c9a84c;font-size:10px;font-weight:700;letter-spacing:0.2em;text-transform:uppercase;margin-bottom:16px;">Here's what you submitted</div>
      <table style="width:100%;border-collapse:collapse;">
        <tr>
          <td style="color:rgba(255,255,255,0.35);font-size:12px;padding:8px 0;border-bottom:1px solid rgba(255,255,255,0.05);width:38%;text-transform:uppercase;letter-spacing:0.08em;">Service</td>
          <td style="color:#ffffff;font-size:14px;padding:8px 0;border-bottom:1px solid rgba(255,255,255,0.05);">${service}</td>
        </tr>
        ${eventType ? `
        <tr>
          <td style="color:rgba(255,255,255,0.35);font-size:12px;padding:8px 0;border-bottom:1px solid rgba(255,255,255,0.05);text-transform:uppercase;letter-spacing:0.08em;">Event Type</td>
          <td style="color:#ffffff;font-size:14px;padding:8px 0;border-bottom:1px solid rgba(255,255,255,0.05);">${eventType}</td>
        </tr>` : ""}
        <tr>
          <td style="color:rgba(255,255,255,0.35);font-size:12px;padding:8px 0;border-bottom:1px solid rgba(255,255,255,0.05);text-transform:uppercase;letter-spacing:0.08em;">Date</td>
          <td style="color:#ffffff;font-size:14px;padding:8px 0;border-bottom:1px solid rgba(255,255,255,0.05);">${dateDisplay}</td>
        </tr>
        ${location ? `
        <tr>
          <td style="color:rgba(255,255,255,0.35);font-size:12px;padding:8px 0;text-transform:uppercase;letter-spacing:0.08em;">Location</td>
          <td style="color:#ffffff;font-size:14px;padding:8px 0;">${location}</td>
        </tr>` : ""}
      </table>
    </div>

    <div style="background:#161616;border-radius:16px;padding:24px;margin-bottom:28px;">
      <p style="color:rgba(255,255,255,0.5);font-size:14px;line-height:1.7;margin:0;">
        <strong style="color:rgba(255,255,255,0.8);">Need to reach Roy directly?</strong><br>
        📧 <a href="mailto:info@2kingsmedia.com" style="color:#c9a84c;text-decoration:none;">info@2kingsmedia.com</a><br>
        📱 <a href="tel:+19193168794" style="color:#c9a84c;text-decoration:none;">+1 (919) 316-8794</a><br>
        📸 <a href="https://instagram.com/unk_el_roy252" style="color:#c9a84c;text-decoration:none;">@unk_el_roy252</a> on Instagram
      </p>
    </div>

    <div style="margin-top:40px;padding-top:24px;border-top:1px solid rgba(255,255,255,0.05);color:rgba(255,255,255,0.2);font-size:11px;">
      2 Kings Media · Henderson, NC · Serving the Triangle &amp; surrounding communities<br>
      You submitted this request at 2kingsmedia.com
    </div>
  </div>
</body>
</html>`;

    // ── Send both emails in parallel ──────────────────────────────────
    const [royResult, customerResult] = await Promise.all([
      resend.emails.send({
        from: FROM_EMAIL,
        to: ROY_EMAIL,
        replyTo: email,
        subject: `New booking request — ${service}${date ? ` · ${date}` : ""}`,
        html: royHtml,
      }),
      resend.emails.send({
        from: FROM_EMAIL,
        to: email,
        subject: `Got your request — 2 Kings Media`,
        html: customerHtml,
      }),
    ]);

    if (royResult.error || customerResult.error) {
      console.error("Resend error:", royResult.error || customerResult.error);
      return NextResponse.json({ error: "Failed to send email." }, { status: 500 });
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Contact API error:", err);
    return NextResponse.json({ error: "Server error." }, { status: 500 });
  }
}
