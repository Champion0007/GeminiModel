import type { AssistantLanguage, ChatMessage } from "@/types/assistant";

const devanagari = /[\u0900-\u097F]/;
const hinglishHints = /\b(karo|kholo|bhejo|mummy|papa|yaar|kaise|kya|hai|nahi|whatsapp pe|open karo)\b/i;

export function detectLanguage(text: string, preferred: AssistantLanguage): ChatMessage["language"] {
  if (preferred === "en-US") return "en-US";
  if (preferred === "hi-IN") return devanagari.test(text) ? "hi-IN" : "hinglish";
  if (devanagari.test(text)) return "hi-IN";
  if (hinglishHints.test(text)) return "hinglish";
  return "en-US";
}

export function recognitionLanguage(language: AssistantLanguage) {
  return language === "hi-IN" ? "hi-IN" : "en-US";
}

export function speechUtteranceLanguage(language: ChatMessage["language"]) {
  return language === "en-US" ? "en-US" : "hi-IN";
}
