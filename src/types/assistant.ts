export type AssistantLanguage = "auto" | "en-US" | "hi-IN";

export type GeminiModel = "gemini-1.5-flash" | "gemini-2.5-pro";

export type Role = "user" | "assistant" | "system";

export interface ChatMessage {
  id: string;
  role: Role;
  content: string;
  language: "en-US" | "hi-IN" | "hinglish";
  createdAt: string;
  action?: AssistantAction;
}

export type AssistantAction =
  | { action: "chat"; answer?: string }
  | { action: "open_website"; url: string }
  | { action: "open_app"; app: string }
  | { action: "google_search"; query: string }
  | { action: "whatsapp_message"; contact: string; message: string }
  | { action: "open_folder"; path: "downloads" | "documents" | "desktop" | "home" | string }
  | { action: "file_search"; query: string; root?: string }
  | { action: "system"; command: "time" | "date" | "battery" }
  | { action: "unknown"; reason: string };

export interface AssistantSettings {
  apiKey: string;
  model: GeminiModel;
  language: AssistantLanguage;
  voiceName: string;
  autoSpeak: boolean;
  wakeWordEnabled: boolean;
  wakeWord: string;
  theme: "dark" | "blackout";
}

export interface MemoryState {
  preferences: Record<string, string>;
  favoriteCommands: string[];
  appLaunchCounts: Record<string, number>;
  automationHistory: AutomationEvent[];
}

export interface AutomationEvent {
  id: string;
  command: string;
  action: AssistantAction;
  status: "success" | "error" | "pending";
  result: string;
  createdAt: string;
}

export interface GeminiChatRequest {
  message: string;
  history: ChatMessage[];
  settings: AssistantSettings;
  memory: MemoryState;
}

export interface GeminiChatResponse {
  text: string;
  action: AssistantAction;
  language: ChatMessage["language"];
}

export interface ElectronAssistantApi {
  executeAction: (action: AssistantAction) => Promise<{ ok: boolean; message: string; data?: unknown }>;
  getRecentFiles: () => Promise<string[]>;
  platform: string;
}

declare global {
  interface Window {
    electronAssistant?: ElectronAssistantApi;
    SpeechRecognition?: typeof SpeechRecognition;
    webkitSpeechRecognition?: typeof SpeechRecognition;
  }
}
