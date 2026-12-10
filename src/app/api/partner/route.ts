import { segments, type SegmentId } from "@/content/partner";

/**
 * Partner enquiries. Validates, drops spam (honeypot), then notifies the right team.
 * Two forms post here: the simple one on /partner (form: "simple": name, email,
 * phone and the way they chose) and the older two-step one kept on /partner/old.
 * Every channel is optional and configured with environment variables (see .env.example):
 *  - Email via Resend's REST API (no SDK dependency)
 *  - A shared Google Sheet via an Apps Script web-app URL
 *  - A Telegram group via a bot
 * With nothing configured (local development), enquiries are logged to the server console.
 */

type Payload = Record<string, string | undefined>;

const ROUTE_ENV: Record<SegmentId, string> = {
  ministry: "PARTNER_EMAIL_MINISTRY",
  church: "PARTNER_EMAIL_CHURCH",
  gara: "PARTNER_EMAIL_GARA",
  mentor: "PARTNER_EMAIL_MENTOR",
};

const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
const clip = (v: unknown, max = 2000) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(request: Request) {
  let body: Payload;
  try {
    body = (await request.json()) as Payload;
  } catch {
    return Response.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: pretend success so bots learn nothing.
  if (clip(body.website)) return Response.json({ ok: true });

  // the simple form names the way by its title; "Something else" has no segment
  const way = clip(body.way, 120);
  const simple = body.form === "simple";
  const segment = simple ? segments.find((s) => s.title === way) : segments.find((s) => s.id === body.segment);
  const entry = {
    segment: segment?.id ?? "",
    name: clip(body.name, 120),
    organisation: clip(body.organisation, 200),
    email: clip(body.email, 200),
    location: clip(body.location, 120),
    phone: clip(body.phone, 40),
    channel: clip(body.channel, 40),
    interest: clip(body.interest, 120),
    message: clip(body.message),
    consent: body.consent === "on" || body.consent === "true",
    receivedAt: new Date().toISOString(),
  };

  if (simple) {
    if (!way) return Response.json({ ok: false, error: "Please choose how you would like to partner." }, { status: 400 });
    if (!entry.name) return Response.json({ ok: false, error: "Please add your name." }, { status: 400 });
    if (!entry.phone) return Response.json({ ok: false, error: "Please add your phone number." }, { status: 400 });
  } else {
    if (!segment) return Response.json({ ok: false, error: "Please choose how you would like to partner." }, { status: 400 });
    if (!entry.name || !entry.message) return Response.json({ ok: false, error: "Please add your name and a message." }, { status: 400 });
    if (!entry.consent) return Response.json({ ok: false, error: "Please tick the consent box." }, { status: 400 });
  }
  if (!isEmail(entry.email)) return Response.json({ ok: false, error: "Please enter a valid email address." }, { status: 400 });

  const title = segment?.title ?? way;
  const routedTo = segment?.routedTo ?? "DS Leadership";

  const summary = [
    `New partner enquiry — ${title}`,
    `Routed to: ${routedTo}`,
    `Name: ${entry.name}`,
    `Organisation / role: ${entry.organisation || "—"}`,
    `Email: ${entry.email}`,
    `Phone or Telegram: ${entry.phone || "—"}`,
    ...(segment && !simple ? [`${segment.interestLabel}: ${entry.interest || "—"}`] : []),
    ...(entry.message ? ["", entry.message] : []),
  ].join("\n");

  const tasks: Promise<unknown>[] = [];

  const to = (segment && process.env[ROUTE_ENV[segment.id]]) || process.env.PARTNER_EMAIL_DEFAULT;
  if (process.env.RESEND_API_KEY && to) {
    tasks.push(
      fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from: process.env.PARTNER_EMAIL_FROM ?? "DS Ethiopia <noreply@dsethiopia.org>",
          to: to.split(",").map((s) => s.trim()),
          reply_to: entry.email,
          subject: `Partner enquiry: ${title} — ${entry.name}`,
          text: summary,
        }),
      }),
    );
  }

  if (process.env.GOOGLE_SHEETS_WEBHOOK_URL) {
    tasks.push(
      fetch(process.env.GOOGLE_SHEETS_WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...entry, way: title, routedTo, status: "New" }),
      }),
    );
  }

  if (process.env.TELEGRAM_BOT_TOKEN && process.env.TELEGRAM_CHAT_ID) {
    tasks.push(
      fetch(`https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chat_id: process.env.TELEGRAM_CHAT_ID, text: summary }),
      }),
    );
  }

  if (tasks.length === 0) {
    console.info("[partner enquiry — no delivery channel configured]\n" + summary);
    return Response.json({ ok: true });
  }

  const results = await Promise.allSettled(tasks);
  const delivered = results.some((r) => r.status === "fulfilled" && (r.value as Response).ok);
  if (!delivered) {
    console.error("[partner enquiry] delivery failed", results);
    return Response.json({ ok: false, error: "We couldn't send your message. Please try again shortly." }, { status: 502 });
  }
  return Response.json({ ok: true });
}
