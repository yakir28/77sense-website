// Website form → Google Sheet (Apps Script web app, see integrations/google-sheet-leads.gs).
// The sheet's address stays on the server. Set LEADS_WEBHOOK_URL in the host's environment,
// or paste the web app URL into SHEET_WEBHOOK_URL below.
const SHEET_WEBHOOK_URL =
  "https://script.google.com/macros/s/AKfycbxMl5GCABIIpB-w0FZfgTSkRDbANwA_C0-MF1wl1D44ySSjnOiYFWvnsI9T7ZGmSQAnVA/exec";

const SPACES = new Set(["משרד", "בניין או לובי", "חנות", "אחר"]);

export async function POST(request: Request) {
  const webhook = process.env.LEADS_WEBHOOK_URL || SHEET_WEBHOOK_URL;
  if (!webhook) return Response.json({ ok: false, error: "not-configured" }, { status: 503 });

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

  try {
    const res = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ name, phone, space, source: "www.77sense.com" }),
      redirect: "follow",
    });
    const result = (await res.json().catch(() => null)) as { ok?: boolean } | null;
    if (!res.ok || !result?.ok) throw new Error("sheet refused");
    return Response.json({ ok: true });
  } catch {
    return Response.json({ ok: false, error: "send" }, { status: 502 });
  }
}
