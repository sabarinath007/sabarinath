import { NextResponse } from "next/server";
import { z } from "zod";
import { PORTFOLIO_PROFILE } from "@/lib/portfolio-data";

const contactSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(120),
  email: z.string().trim().email("Please enter a valid email address"),
  message: z.string().trim().min(1, "Message is required").max(5000),
});

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 },
    );
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0]?.message ?? "Invalid input.";
    return NextResponse.json({ error: firstIssue }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) {
    return NextResponse.json(
      {
        error:
          "Email delivery is not configured yet (missing RESEND_API_KEY in .env).",
      },
      { status: 500 },
    );
  }

  const { name, email, message } = parsed.data;
  const toEmail =
    process.env.CONTACT_TO_EMAIL?.trim() || PORTFOLIO_PROFILE.contactEmail;
  const fromEmail =
    process.env.RESEND_FROM_EMAIL?.trim() ||
    "Portfolio <onboarding@resend.dev>";

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      signal: AbortSignal.timeout(10_000),
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject: `Portfolio Message from ${name}`,
        text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
        html: `
          <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #111827;">
            <h2 style="margin: 0 0 12px;">New Portfolio Message</h2>
            <p style="margin: 4px 0;"><strong>Name:</strong> ${escapeHtml(name)}</p>
            <p style="margin: 4px 0;"><strong>Email:</strong> ${escapeHtml(email)}</p>
            <hr style="margin: 16px 0; border: 0; border-top: 1px solid #e5e7eb;" />
            <p style="white-space: pre-wrap; margin: 0;">${escapeHtml(message)}</p>
          </div>
        `,
      }),
    });

    if (!res.ok) {
      const errData = (await res.json().catch(() => null)) as
        | { message?: string }
        | null;
      console.error("Resend API error:", res.status, errData);
      return NextResponse.json(
        {
          error:
            errData?.message ||
            "Failed to send email. Please try again later.",
        },
        { status: 502 },
      );
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Resend request failed:", err);
    return NextResponse.json(
      { error: "Email service timed out or could not be reached." },
      { status: 504 },
    );
  }
}
