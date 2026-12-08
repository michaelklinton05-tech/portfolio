import { NextResponse } from "next/server";

/**
 * Contact form endpoint. It validates the payload and logs it.
 * To actually receive emails, plug in a provider here (e.g. Resend, Postmark)
 * and read its API key from an environment variable.
 */
export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  const name = String(body.name ?? "").trim();
  const email = String(body.email ?? "").trim();
  const message = String(body.message ?? "").trim();

  if (!name || name.length > 120) return NextResponse.json({ ok: false, error: "Invalid name" }, { status: 422 });
  if (!/^\S+@\S+\.\S+$/.test(email) || email.length > 200) return NextResponse.json({ ok: false, error: "Invalid email" }, { status: 422 });
  if (message.length < 10 || message.length > 5000) return NextResponse.json({ ok: false, error: "Invalid message" }, { status: 422 });

  console.log("[contact]", { name, email, topic: body.topic, budget: body.budget, message });
  return NextResponse.json({ ok: true });
}
