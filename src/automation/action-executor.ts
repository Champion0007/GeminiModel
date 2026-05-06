"use client";

import type { AssistantAction } from "@/types/assistant";

export async function executeAssistantAction(action: AssistantAction) {
  if (action.action === "chat" || action.action === "unknown") {
    return { ok: true, message: action.action === "unknown" ? action.reason : "Conversation only" };
  }

  if (window.electronAssistant) {
    return window.electronAssistant.executeAction(action);
  }

  if (action.action === "open_website") {
    window.open(action.url, "_blank", "noopener,noreferrer");
    return { ok: true, message: `Opened ${action.url}` };
  }

  if (action.action === "google_search") {
    window.open(`https://www.google.com/search?q=${encodeURIComponent(action.query)}`, "_blank", "noopener,noreferrer");
    return { ok: true, message: `Searching ${action.query}` };
  }

  if (action.action === "whatsapp_message") {
    const url = `https://web.whatsapp.com/send?text=${encodeURIComponent(action.message)}`;
    window.open(url, "_blank", "noopener,noreferrer");
    return { ok: true, message: `Opened WhatsApp Web for ${action.contact}` };
  }

  return { ok: false, message: "Desktop automation needs the Electron app. Run npm run desktop." };
}
