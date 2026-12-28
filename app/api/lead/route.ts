// Website form → the 77sense CRM (Supabase) and the Google Sheet (Apps Script web app, see integrations/google-sheet-leads.gs).
// The sheet's address stays on the server. Set LEADS_WEBHOOK_URL in the host's environment,
// or paste the web app URL into SHEET_WEBHOOK_URL below.
const SHEET_WEBHOOK_URL =
  "https://script.google.com/macros/s/AKfycbxMl5GCABIIpB-w0FZfgTSkRDbANwA_C0-MF1wl1D44ySSjnOiYFWvnsI9T7ZGmSQAnVA/exec";

// The CRM's lead intake: a Supabase function that can only add one checked lead row.
// The publishable key is meant to be public; access is enforced in the database.
const CRM_URL = "https://zaisbuhkfzbynpofvmhe.supabase.co/rest/v1/rpc/submit_website_lead";
const CRM_KEY = "sb_publishable_v-oLb-bhJ_vr1FFOLo6lqw_mnm2KaOj";

async function sendToCrm(name: string, phone: string, space: string, campaign: string) {
  const res = await fetch(CRM_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json", apikey: CRM_KEY },
    body: JSON.stringify({ p_name: name, p_phone: phone, p_space: space, p_utm: campaign }),
  });
  if (!res.ok) throw new Error("crm refused");
}

async function sendToSheet(webhook: string, name: string, phone: string, space: string) {
  const res = await fetch(webhook, {
    method: "POST",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify({ name, phone, space, source: "www.77sense.com" }),
    redirect: "follow",
  });
  const result = (await res.json().catch(() => null)) as { ok?: boolean } | null;
  if (!res.ok || !result?.ok) throw new Error("sheet refused");
}

const SPACES = new Set(["משרד", "בניין או לובי", "חנות", "אחר"]);

export async function POST(request: Request) {
  const webhook = process.env.LEADS_WEBHOOK_URL || SHEET_WEBHOOK_URL;

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "invalid" }, { status: 400 });
  }

  // bots fill the hidden "company" field; answer as if it worked and drop it
  if (typeof body.company === "string" && body.company.trim()) return Response.json({ ok: true });

  const name = String(body.name ?? "").trim().slice(0, 80);
  const phone = String(body.phone ?? "").trim().slice(0, 30);
  const space = String(body.space ?? "").trim();
  if (name.length < 2 || !/^[0-9+\-\s()]{9,20}$/.test(phone) || !SPACES.has(space)) {
    return Response.json({ ok: false, error: "invalid" }, { status: 400 });
  }

  // Leads from the free-trial popup are marked: "campaign" in the CRM; in the sheet and its email, next to the business type.
  const trial = body.offer === "trial";

  // The lead counts as received when at least one of the two places has it.
  const results = await Promise.allSettled([
    sendToCrm(name, phone, space, trial ? "popup/free-trial-month" : ""),
    webhook ? sendToSheet(webhook, name, phone, trial ? `${space} · חודש ניסיון חינם` : space) : Promise.reject(new Error("no sheet")),
  ]);
  if (results.some((r) => r.status === "fulfilled")) return Response.json({ ok: true });
  return Response.json({ ok: false, error: "send" }, { status: 502 });
}
