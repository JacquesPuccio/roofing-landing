// Server-side delivery of this landing's form to the same lead chain as
// iconroofinggroup.com (n8n "Website Lead Intake": Trello card, roof report,
// team notice). The browser posts here instead of calling n8n directly, because
// some visitors' networks block that domain.
// Backup: the browser also posts to Formspree; n8n (iconLeadRescateA) turns that
// email into the card if this call did not get through. The leadId keeps both
// paths from creating two cards.
// {"probe": true} checks landing → n8n end to end without creating anything.

import { randomUUID } from "node:crypto";

export const maxDuration = 60;

const N8N_LEAD_URL = "https://n8n.iconroofinggroup.com/webhook/icon-roofing-lead";
const ATTEMPT_TIMEOUT_MS = 8000;
const RETRY_DELAYS_MS = [1500, 4000];
const FIELDS = ["firstName", "lastName", "phone", "email", "address", "service", "message"];
const ATTR_FIELDS = ["gclid", "gbraid", "wbraid", "utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "referrer", "landing_page"];

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function cleanLead(body) {
  const lead = {};
  for (const k of FIELDS) lead[k] = String(body?.[k] ?? "").trim().slice(0, k === "message" ? 4000 : 200);
  const attr = body?.attribution && typeof body.attribution === "object" ? body.attribution : {};
  for (const k of ATTR_FIELDS) {
    const v = String(attr[k] ?? "").replace(/[\r\n]+/g, " ").trim().slice(0, 300);
    if (v) lead[k] = v;
  }
  lead.leadId = /^[\w-]{8,64}$/.test(String(body?.leadId || "")) ? body.leadId : randomUUID();
  return lead;
}

async function postToN8n(payload, ip) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), ATTEMPT_TIMEOUT_MS);
  try {
    const res = await fetch(N8N_LEAD_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Lead-Key": process.env.LEAD_INTAKE_KEY || "",
        ...(ip ? { "X-Lead-Client-Ip": ip } : {}),
      },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });
    return { ok: res.ok, status: res.status };
  } catch (err) {
    return { ok: false, status: 0, error: err.name === "AbortError" ? "timeout" : err.message };
  } finally {
    clearTimeout(timer);
  }
}

// Up to 3 tries; 4xx answers are final (429 = rate limit), only network
// errors, timeouts and 5xx are retried.
async function sendToN8n(payload, ip) {
  let last;
  for (let i = 0; i <= RETRY_DELAYS_MS.length; i++) {
    if (i) await sleep(RETRY_DELAYS_MS[i - 1]);
    last = await postToN8n(payload, ip);
    if (last.ok || (last.status >= 400 && last.status < 500)) return last;
  }
  return last;
}

export async function POST(request) {
  let body = {};
  try { body = await request.json(); } catch (_) {}
  const ip = String(request.headers.get("x-forwarded-for") || request.headers.get("x-real-ip") || "").split(",")[0].trim();

  if (body?.probe === true) {
    const r = await sendToN8n({ probe: true }, ip);
    return Response.json({ ok: r.ok, n8nStatus: r.status }, { status: r.ok ? 200 : 502 });
  }

  const lead = cleanLead(body);
  if (!lead.phone && !lead.email) {
    return Response.json({ error: "missing_contact_info" }, { status: 400 });
  }

  const r = await sendToN8n(lead, ip);
  if (!r.ok) console.error("LEAD_NOT_DELIVERED_TO_N8N", r.status || r.error, lead.leadId);
  return Response.json({ ok: r.ok }, { status: r.ok ? 200 : 502 });
}
