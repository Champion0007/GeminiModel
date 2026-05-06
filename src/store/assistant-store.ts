"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { DEFAULT_SETTINGS } from "@/config/assistant";
import { detectLanguage } from "@/utils/language";
import { uid } from "@/utils/id";
import type { AssistantAction, AssistantSettings, AutomationEvent, ChatMessage, MemoryState } from "@/types/assistant";

interface AssistantStore {
  messages: ChatMessage[];
  settings: AssistantSettings;
  memory: MemoryState;
  isListening: boolean;
  isSpeaking: boolean;
  isThinking: boolean;
  transcript: string;
  setListening: (value: boolean) => void;
  setSpeaking: (value: boolean) => void;
  setThinking: (value: boolean) => void;
  setTranscript: (value: string) => void;
  addMessage: (message: Omit<ChatMessage, "id" | "createdAt">) => ChatMessage;
  updateSettings: (settings: Partial<AssistantSettings>) => void;
  rememberAutomation: (event: Omit<AutomationEvent, "id" | "createdAt">) => void;
  trackAction: (action: AssistantAction) => void;
  clearChat: () => void;
}

const initialMemory: MemoryState = {
  preferences: {},
  favoriteCommands: [],
  appLaunchCounts: {},
  automationHistory: []
};

export const useAssistantStore = create<AssistantStore>()(
  persist(
    (set, get) => ({
      messages: [],
      settings: DEFAULT_SETTINGS,
      memory: initialMemory,
      isListening: false,
      isSpeaking: false,
      isThinking: false,
      transcript: "",
      setListening: (value) => set({ isListening: value }),
      setSpeaking: (value) => set({ isSpeaking: value }),
      setThinking: (value) => set({ isThinking: value }),
      setTranscript: (value) => set({ transcript: value }),
      addMessage: (message) => {
        const complete: ChatMessage = {
          ...message,
          id: uid("msg"),
          createdAt: new Date().toISOString(),
          language: message.language ?? detectLanguage(message.content, get().settings.language)
        };
        set((state) => ({ messages: [...state.messages, complete].slice(-80) }));
        return complete;
      },
      updateSettings: (settings) => set((state) => ({ settings: { ...state.settings, ...settings } })),
      rememberAutomation: (event) => set((state) => ({
        memory: {
          ...state.memory,
          automationHistory: [{ ...event, id: uid("auto"), createdAt: new Date().toISOString() }, ...state.memory.automationHistory].slice(0, 80)
        }
      })),
      trackAction: (action) => set((state) => {
        if (action.action !== "open_app") return state;
        const app = action.app.toLowerCase();
        return {
          memory: {
            ...state.memory,
            appLaunchCounts: {
              ...state.memory.appLaunchCounts,
              [app]: (state.memory.appLaunchCounts[app] ?? 0) + 1
            }
          }
        };
      }),
      clearChat: () => set({ messages: [] })
    }),
    {
      name: "gemini-desktop-assistant",
      partialize: (state) => ({ messages: state.messages, settings: state.settings, memory: state.memory })
    }
  )
);
