import { NextRequest, NextResponse } from "next/server";

const EMAIL_WEBHOOK_URL = process.env.EMAIL_WEBHOOK_URL;

export async function POST(req: NextRequest) {
  try {
    if (!EMAIL_WEBHOOK_URL) {
      console.error("EMAIL_WEBHOOK_URL environment variable is not set");
      return NextResponse.json(
        { error: "Server configuration error" },
        { status: 500 }
      );
    }

    const body = await req.json();
    const { email, language } = body;

    if (!email || typeof email !== "string") {
      return NextResponse.json({ error: "Invalid email" }, { status: 400 });
    }

    // Validate language (default to 'en' if missing or invalid)
    const validLanguage =
      language && ["en", "es", "fr"].includes(language) ? language : "en";

    // Log the received data
    console.log(
      `Processing request: email=${email}, language=${validLanguage}`
    );

    const resp = await fetch(EMAIL_WEBHOOK_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email,
        language: validLanguage,
      }),
    });

    if (!resp.ok) {
      console.error(`Error from webhook: ${resp.status} ${resp.statusText}`);
      return NextResponse.json(
        { error: `Webhook error: ${resp.status}` },
        { status: resp.status }
      );
    }

    const text = await resp.text();
    // Try to parse as JSON, otherwise return text
    try {
      const json = JSON.parse(text);
      return NextResponse.json(json, { status: 200 });
    } catch {
      return NextResponse.json(
        { success: true, message: text },
        { status: 200 }
      );
    }
  } catch (err: any) {
    console.error("Proxy error:", err);
    return NextResponse.json(
      { error: "Proxy error", details: err.message },
      { status: 500 }
    );
  }
}
