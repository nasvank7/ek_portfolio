import { Resend } from "resend";
import { contactSchema } from "@/lib/contact-schema";

/**
 * Contact form endpoint.
 * Env:
 *   RESEND_API_KEY      — from resend.com
 *   CONTACT_TO_EMAIL    — inbox that receives enquiries
 *   CONTACT_FROM_EMAIL  — a sender on a domain verified in Resend, e.g. "Portfolio <hello@yourdomain.com>"
 */

// Best-effort throttle per server instance: 5 messages per IP per 10 minutes.
const WINDOW_MS = 10 * 60 * 1000;
const LIMIT = 5;
const hits = new Map<string, number[]>();

function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > LIMIT;
}

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (limited(ip)) {
    return Response.json({ error: "Too many messages from this connection. Try again in a few minutes." }, { status: 429 });
  }

  let json: unknown;
  try {
    json = await request.json();
  } catch {
    return Response.json({ error: "The form data couldn't be read. Refresh the page and try again." }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(json);
  if (!parsed.success) {
    return Response.json({ error: parsed.error.issues[0]?.message ?? "Check the form and try again." }, { status: 422 });
  }

  const { name, email, projectType, budget, message, company } = parsed.data;
  // Honeypot filled: pretend success, send nothing.
  if (company) return Response.json({ ok: true });

  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL ?? "Portfolio <onboarding@resend.dev>";
  if (!key || !to) {
    return Response.json(
      { error: "The contact form isn't connected yet. Message me on LinkedIn instead." },
      { status: 503 },
    );
  }

  const resend = new Resend(key);
  const { error } = await resend.emails.send({
    from,
    to: [to],
    replyTo: email,
    subject: `New enquiry: ${projectType} from ${name}`,
    text: [
      `Name: ${name}`,
      `Email: ${email}`,
      `Project type: ${projectType}`,
      `Budget: ${budget}`,
      "",
      message,
      "",
      "— Sent from the portfolio contact form",
    ].join("\n"),
  });

  if (error) {
    console.error("Resend error", error);
    return Response.json({ error: "The message couldn't be sent. Try again in a minute, or message me on LinkedIn." }, { status: 502 });
  }

  return Response.json({ ok: true });
}
