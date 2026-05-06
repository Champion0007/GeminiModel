"use client";

import { useCallback } from "react";
import { executeAssistantAction } from "@/automation/action-executor";
import { sendAssistantMessage } from "@/services/assistant-client";
import { useAssistantStore } from "@/store/assistant-store";
import { toast } from "@/hooks/use-toast";
import { detectLanguage } from "@/utils/language";
import { speak } from "@/voice/speech";

export function useAssistantChat() {
  const store = useAssistantStore();

  const submit = useCallback(async (content: string, source: "text" | "voice" = "text") => {
    const clean = content.trim();
    if (!clean) return;

    const userMessage = store.addMessage({
      role: "user",
      content: clean,
      language: detectLanguage(clean, store.settings.language)
    });

    store.setThinking(true);
    try {
      const response = await sendAssistantMessage({
        message: clean,
        history: [...store.messages, userMessage],
        settings: store.settings,
        memory: store.memory
      });

      const assistantMessage = store.addMessage({
        role: "assistant",
        content: response.text,
        language: response.language,
        action: response.action
      });

      store.trackAction(response.action);
      const actionResult = await executeAssistantAction(response.action);
      if (response.action.action !== "chat") {
        store.rememberAutomation({
          command: clean,
          action: response.action,
          status: actionResult.ok ? "success" : "error",
          result: actionResult.message
        });
        toast({
          title: actionResult.ok ? "Automation executed" : "Automation needs attention",
          description: actionResult.message,
          variant: actionResult.ok ? "success" : "error"
        });
      }

      if (store.settings.autoSpeak || source === "voice") {
        store.setSpeaking(true);
        speak(assistantMessage.content, assistantMessage.language, store.settings.voiceName, () => store.setSpeaking(false));
      }
    } catch (error) {
      const message = error instanceof Error ? error.message : "Assistant failed";
      store.addMessage({ role: "assistant", content: message, language: "en-US" });
      toast({ title: "Assistant error", description: message, variant: "error" });
    } finally {
      store.setThinking(false);
    }
  }, [store]);

  return { submit };
}
