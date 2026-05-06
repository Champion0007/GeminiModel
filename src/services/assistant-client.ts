"use client";

import type { GeminiChatRequest, GeminiChatResponse } from "@/types/assistant";

export async function sendAssistantMessage(payload: GeminiChatRequest): Promise<GeminiChatResponse> {
  const response = await fetch("/api/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.error ?? "Assistant request failed");
  return data as GeminiChatResponse;
}
