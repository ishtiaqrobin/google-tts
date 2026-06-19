import { NextRequest, NextResponse } from "next/server";

// Rate limiting store (in production, use Redis or similar)
const rateLimitStore = new Map<string, { count: number; resetTime: number }>();

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const windowMs = 60 * 60 * 1000; // 1 hour
  const maxRequests = 100; // Max requests per hour

  const userLimit = rateLimitStore.get(ip);

  if (!userLimit || now > userLimit.resetTime) {
    rateLimitStore.set(ip, { count: 1, resetTime: now + windowMs });
    return true;
  }

  if (userLimit.count >= maxRequests) {
    return false;
  }

  userLimit.count++;
  return true;
}

function getClientIP(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  const realIP = request.headers.get("x-real-ip");
  return forwarded?.split(",")[0] || realIP || "unknown";
}

export async function POST(request: NextRequest) {
  try {
    // Rate limiting
    const clientIP = getClientIP(request);
    if (!checkRateLimit(clientIP)) {
      return NextResponse.json(
        { error: "Rate limit exceeded. Please try again later." },
        { status: 429 }
      );
    }

    const { text, voice, language } = await request.json();

    // Input validation
    if (!text || typeof text !== "string") {
      return NextResponse.json(
        { error: "Text is required and must be a string" },
        { status: 400 }
      );
    }

    if (text.length > 5000) {
      return NextResponse.json(
        { error: "Text length cannot exceed 5000 characters" },
        { status: 400 }
      );
    }

    if (text.trim().length === 0) {
      return NextResponse.json(
        { error: "Text cannot be empty" },
        { status: 400 }
      );
    }

    if (!process.env.GOOGLE_API_KEY) {
      console.error("Google API key not configured");
      return NextResponse.json(
        { error: "Service configuration error" },
        { status: 500 }
      );
    }

    // Sanitize text input
    const sanitizedText = text.trim().replace(/[<>]/g, "");

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${process.env.GOOGLE_API_KEY}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                {
                  text: sanitizedText,
                },
              ],
            },
          ],
          generationConfig: {
            responseMimeType: "audio/mpeg",
            responseSchema: {
              type: "object",
              properties: {
                audio: {
                  type: "string",
                  description: "Base64 encoded audio data",
                },
              },
            },
          },
        }),
      }
    );

    if (!response.ok) {
      const errorData = await response.text();
      console.error("Google API Error:", {
        status: response.status,
        statusText: response.statusText,
        error: errorData,
      });

      if (response.status === 401) {
        return NextResponse.json({ error: "Invalid API key" }, { status: 401 });
      }

      if (response.status === 429) {
        return NextResponse.json(
          { error: "API rate limit exceeded" },
          { status: 429 }
        );
      }

      return NextResponse.json(
        { error: "Failed to generate speech. Please try again." },
        { status: response.status }
      );
    }

    const data = await response.json();

    if (
      !data.candidates ||
      !data.candidates[0] ||
      !data.candidates[0].content
    ) {
      console.error("Invalid API response structure:", data);
      return NextResponse.json(
        { error: "Invalid response from speech service" },
        { status: 500 }
      );
    }

    const audioData = data.candidates[0].content.parts[0].text;

    if (!audioData) {
      return NextResponse.json(
        { error: "No audio data received" },
        { status: 500 }
      );
    }

    return NextResponse.json({
      audio: audioData,
      success: true,
      metadata: {
        textLength: sanitizedText.length,
        voice: voice || "default",
        timestamp: new Date().toISOString(),
      },
    });
  } catch (error) {
    console.error("TTS API Error:", error);

    if (error instanceof SyntaxError) {
      return NextResponse.json(
        { error: "Invalid request format" },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { error: "Internal server error. Please try again later." },
      { status: 500 }
    );
  }
}
