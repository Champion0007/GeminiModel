import type { AssistantAction } from "@/types/assistant";

const websiteAliases: Record<string, string> = {
  youtube: "https://youtube.com",
  google: "https://google.com",
  gmail: "https://mail.google.com",
  github: "https://github.com",
  linkedin: "https://linkedin.com",
  instagram: "https://instagram.com",
  whatsapp: "https://web.whatsapp.com"
};

export function fallbackIntentParser(input: string): AssistantAction {
  const text = input.trim();
  const lower = text.toLowerCase();

  const whatsapp = lower.match(/(?:message|bhejo|send)\s+(?:to\s+)?(.+?)\s+(?:on|pe|par)?\s*whatsapp.*?(?:message|msg|saying|bolke|ki)?\s*["']?(.+?)["']?$/i)
    ?? lower.match(/(.+?)\s+ko\s+whatsapp\s+(?:pe|par)\s+(.+?)\s+bhejo/i);
  if (whatsapp?.[1] && whatsapp?.[2]) {
    return { action: "whatsapp_message", contact: cleanName(whatsapp[1]), message: whatsapp[2].trim() };
  }

  const search = lower.match(/(?:search|google|find|dhundo|dhoondo)\s+(?:google\s+)?(?:for\s+)?(.+)/i);
  if (search?.[1]) return { action: "google_search", query: search[1].trim() };

  const openWebsite = Object.entries(websiteAliases).find(([name]) => lower.includes(name) && /(open|kholo|karo|chalao)/i.test(lower));
  if (openWebsite) return { action: "open_website", url: openWebsite[1] };

  const app = lower.match(/(?:open|launch|start|kholo|chalao|open karo)\s+([a-z0-9 ._-]+)/i)
    ?? lower.match(/([a-z0-9 ._-]+)\s+(?:open karo|kholo|chalao)/i);
  if (app?.[1]) return { action: "open_app", app: app[1].trim() };

  if (/downloads|documents|desktop/.test(lower) && /(open|kholo)/.test(lower)) {
    if (lower.includes("download")) return { action: "open_folder", path: "downloads" };
    if (lower.includes("document")) return { action: "open_folder", path: "documents" };
    return { action: "open_folder", path: "desktop" };
  }

  return { action: "chat" };
}

export function normalizeAction(action: unknown, fallbackText: string): AssistantAction {
  if (!action || typeof action !== "object") return fallbackIntentParser(fallbackText);
  const candidate = action as Partial<AssistantAction> & Record<string, unknown>;
  switch (candidate.action) {
    case "open_website":
      return { action: "open_website", url: String(candidate.url ?? "") || "https://google.com" };
    case "open_app":
      return { action: "open_app", app: String(candidate.app ?? "chrome") };
    case "google_search":
      return { action: "google_search", query: String(candidate.query ?? fallbackText) };
    case "whatsapp_message":
      return {
        action: "whatsapp_message",
        contact: String(candidate.contact ?? ""),
        message: String(candidate.message ?? "")
      };
    case "open_folder":
      return { action: "open_folder", path: String(candidate.path ?? "home") };
    case "file_search":
      return { action: "file_search", query: String(candidate.query ?? ""), root: String(candidate.root ?? "") };
    case "system":
      return { action: "system", command: candidate.command === "date" || candidate.command === "battery" ? candidate.command : "time" };
    case "unknown":
      return { action: "unknown", reason: String(candidate.reason ?? "Unable to parse command") };
    default:
      return { action: "chat", answer: typeof candidate.answer === "string" ? candidate.answer : undefined };
  }
}

function cleanName(value: string) {
  return value.replace(/\b(to|ko|message|send|bhejo|rahul|whatsapp)\b/gi, (match) => (match.toLowerCase() === "rahul" ? match : "")).trim();
}
