"use client";

import { speechUtteranceLanguage } from "@/utils/language";
import type { ChatMessage } from "@/types/assistant";

export function speak(text: string, language: ChatMessage["language"], voiceName = "", onEnd?: () => void) {
  if (!("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = speechUtteranceLanguage(language);
  utterance.rate = language === "en-US" ? 1 : 0.95;
  utterance.pitch = 1.02;
  const voice = window.speechSynthesis.getVoices().find((item) => item.name === voiceName || item.lang === utterance.lang);
  if (voice) utterance.voice = voice;
  utterance.onend = () => onEnd?.();
  window.speechSynthesis.speak(utterance);
}

export function stopSpeaking() {
  if ("speechSynthesis" in window) window.speechSynthesis.cancel();
}
