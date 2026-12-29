import { validateContact } from "./contact-validate.js";

const WINDOW_MS = 60_000;
const LIMIT = 5;
const hits = new Map(); // per-instance best-effort rate limit

function rateLimited(ip) {
  const now = Date.now();
  const list = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  list.push(now);
  hits.set(ip, list);
  return list.length > LIMIT;
}

async function readBody(req) {
  if (req.body !== undefined) return req.body;
  let raw = "";
  for await (const chunk of req) {
    raw += chunk;
    if (raw.length > 10_000) throw new Error("payload too large");
  }
  return raw ? JSON.parse(raw) : {};
}

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  const ip = String(req.headers["x-forwarded-for"] ?? req.socket?.remoteAddress ?? "unknown").split(",")[0].trim();
  if (rateLimited(ip)) return res.status(429).json({ error: "Too many messages. Please try again in a minute." });

  let body;
  try {
    body = await readBody(req);
  } catch {
    return res.status(400).json({ error: "Invalid JSON body." });
  }

  const result = validateContact(body);
  if (!result.ok) return res.status(422).json({ error: "Please fix the highlighted fields.", errors: result.errors });
  if (result.isBot) return res.status(200).json({ ok: true }); // silently accept, send nothing

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!apiKey || !to) {
    return res.status(503).json({ error: "The contact form is not configured yet. Please email directly." });
  }

  const { name, email, message } = result.value;
  try {
    const upstream = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL ?? "Portfolio <onboarding@resend.dev>",
        to: [to],
        reply_to: email,
        subject: `Portfolio contact from ${name}`,
        text: `${message}\n\n— ${name} <${email}>`,
      }),
    });
    if (!upstream.ok) throw new Error(`upstream ${upstream.status}`);
    return res.status(200).json({ ok: true });
  } catch {
    return res.status(502).json({ error: "Could not send your message right now. Please try again later." });
  }
}
