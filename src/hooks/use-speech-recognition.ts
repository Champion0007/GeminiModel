"use client";

import { useCallback, useRef } from "react";
import { recognitionLanguage } from "@/utils/language";
import type { AssistantLanguage } from "@/types/assistant";

export function useSpeechRecognition(language: AssistantLanguage, onFinal: (text: string) => void, onPartial: (text: string) => void) {
  const recognitionRef = useRef<SpeechRecognition | null>(null);

  const stop = useCallback(() => {
    recognitionRef.current?.stop();
    recognitionRef.current = null;
  }, []);

  const start = useCallback(() => {
    const SpeechRecognitionCtor = window.SpeechRecognition ?? window.webkitSpeechRecognition;
    if (!SpeechRecognitionCtor) {
      throw new Error("SpeechRecognition is not supported in this browser runtime.");
    }
    stop();
    const recognition = new SpeechRecognitionCtor();
    recognition.lang = recognitionLanguage(language);
    recognition.interimResults = true;
    recognition.continuous = true;
    recognition.onresult = (event) => {
      let interim = "";
      for (let index = event.resultIndex; index < event.results.length; index += 1) {
        const result = event.results[index];
        const text = result[0]?.transcript ?? "";
        if (result.isFinal) onFinal(text.trim());
        else interim += text;
      }
      if (interim.trim()) onPartial(interim.trim());
    };
    recognitionRef.current = recognition;
    recognition.start();
  }, [language, onFinal, onPartial, stop]);

  return { start, stop };
}
