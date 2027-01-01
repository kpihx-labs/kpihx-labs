// Cloudflare Pages Function: /api/contact
// Handles both general contact messages and private skill access requests.
// Configure RESEND_API_KEY (+ optional CONTACT_TO_EMAIL) in Cloudflare Pages env vars.

interface Env {
  RESEND_API_KEY?: string;
  CONTACT_TO_EMAIL?: string;
  CONTACT_FROM_EMAIL?: string;
}

interface Payload {
  kind?: "contact" | "skill-access";
  name?: string;
  email?: string;
  subject?: string;
  skill?: string;
  message?: string;
}

export async function onRequestPost(context: { request: Request; env: Env }): Promise<Response> {
  const headers = { "Content-Type": "application/json; charset=utf-8" };
  let body: Payload;
  try {
    body = (await context.request.json()) as Payload;
  } catch {
    return new Response(JSON.stringify({ ok: false, error: "Invalid JSON payload." }), { status: 400, headers });
  }

  const name = (body.name || "").trim().slice(0, 120);
  const email = (body.email || "").trim().slice(0, 160);
  const message = (body.message || "").trim().slice(0, 3000);
  const kind = body.kind === "skill-access" ? "skill-access" : "contact";
  const skill = (body.skill || "").trim().slice(0, 80);

  if (!name || !email || !email.includes("@") || !message) {
    return new Response(
      JSON.stringify({ ok: false, error: "Please fill in your name, a valid email, and a message." }),
      { status: 400, headers }
    );
  }

  const toEmail = context.env.CONTACT_TO_EMAIL || "kpihx@kpihx-labs.com";
  const fromEmail = context.env.CONTACT_FROM_EMAIL || "noreply@kpihx-labs.com";
  const subject =
    kind === "skill-access"
      ? `[kpihx-labs] Skill access request: ${skill || "private skill"} (${name})`
      : `[kpihx-labs] ${body.subject ? body.subject.trim().slice(0, 120) : "New message"} (${name})`;

  if (!context.env.RESEND_API_KEY) {
    return new Response(
      JSON.stringify({
        ok: false,
        fallback: "mailto",
        to: toEmail,
        subject,
        body: `From: ${name} <${email}>\n${skill ? `Skill: ${skill}\n` : ""}\n${message}`,
      }),
      { status: 200, headers }
    );
  }

  const text = [
    `Type: ${kind}`,
    skill ? `Skill requested: ${skill}` : null,
    `From: ${name} <${email}>`,
    "",
    message,
  ]
    .filter(Boolean)
    .join("\n");

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${context.env.RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: fromEmail,
      to: [toEmail],
      reply_to: email,
      subject,
      text,
    }),
  });

  if (!res.ok) {
    return new Response(
      JSON.stringify({
        ok: false,
        fallback: "mailto",
        to: toEmail,
        subject,
        body: text,
      }),
      { status: 200, headers }
    );
  }

  return new Response(JSON.stringify({ ok: true }), { status: 200, headers });
}
