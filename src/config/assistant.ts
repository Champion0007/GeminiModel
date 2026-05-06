import type { AssistantSettings } from "@/types/assistant";

export const DEFAULT_SETTINGS: AssistantSettings = {
  apiKey: process.env.NEXT_PUBLIC_GEMINI_API_KEY || "",
  model: "gemini-1.5-flash",
  language: "auto",
  voiceName: "",
  autoSpeak: true,
  wakeWordEnabled: false,
  wakeWord: "hey gemini",
  theme: "blackout"
};

export const SUPPORTED_LANGUAGES = [
  { value: "auto", label: "Auto detect" },
  { value: "en-US", label: "English" },
  { value: "hi-IN", label: "Hindi / Hinglish" }
] as const;

export const QUICK_ACTIONS = [
  "Open Chrome",
  "Chrome open karo",
  "Search Google for Gemini 2.5 examples",
  "Open YouTube",
  "VS Code open karo",
  "Mummy ko WhatsApp pe hello bhejo"
];

export const SYSTEM_PROMPT = `You are Astra, a futuristic multilingual desktop AI assistant powered by Google Gemini.
You understand English, Hindi, and Hinglish. Dynamically answer in the user's current language.
You can chat naturally and infer desktop intents.
Return concise, helpful responses. When an action is required, emit a JSON action internally with one of:
chat, open_website, open_app, google_search, whatsapp_message, open_folder, file_search, system, unknown.
Be careful with destructive operations: do not delete, modify, purchase, or send sensitive data.`;
