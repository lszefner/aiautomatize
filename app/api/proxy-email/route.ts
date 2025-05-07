import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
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

    const resp = await fetch(
      "https://primary-production-3b08.up.railway.app/webhook/ba0ad847-da14-4649-9e22-ab6ed239386d",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          language: validLanguage,
        }),
      }
    );

    if (!resp.ok) {
      console.error(`Error from webhook: ${resp.status} ${resp.statusText}`);
      return NextResponse.json(
        { error: `Webhook error: ${resp.status}` },
        { status: resp.status }
      );
    }

    const text = await resp.text();
    return new NextResponse(text, { status: resp.status });
  } catch (err: any) {
    console.error("Proxy error:", err);
    return NextResponse.json(
      { error: "Proxy error", details: err.message },
      { status: 500 }
    );
  }
}
