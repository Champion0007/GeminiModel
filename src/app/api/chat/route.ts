import { NextResponse } from "next/server";
import { askGemini } from "@/ai/gemini-service";
import type { GeminiChatRequest } from "@/types/assistant";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as GeminiChatRequest;
    if (!body.message?.trim()) {
      return NextResponse.json({ error: "Message is required" }, { status: 400 });
    }
    const response = await askGemini(body);
    return NextResponse.json(response);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Gemini request failed";
    // Log full error server-side for diagnostics
    // In development, return stack trace to the client to aid debugging.
    // Do NOT enable stack traces in production.
    // eslint-disable-next-line no-console
    console.error(error);
    if (process.env.NODE_ENV === "development") {
      return NextResponse.json({ error: message, details: error instanceof Error ? { name: error.name, stack: error.stack } : null }, { status: 500 });
    }
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
