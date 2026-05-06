"use client";

import { motion } from "framer-motion";
import { useAssistantStore } from "@/store/assistant-store";

export function VoiceVisualizer() {
  const active = useAssistantStore((state) => state.isListening || state.isSpeaking || state.isThinking);
  return (
    <div className="flex h-14 items-center justify-center gap-1.5">
      {Array.from({ length: 28 }).map((_, index) => (
        <motion.span
          key={index}
          className="w-1 rounded-full bg-gradient-to-t from-violet-500 to-emerald-200"
          animate={{ height: active ? [8, 18 + ((index * 7) % 34), 10] : [8, 12, 8], opacity: active ? [0.55, 1, 0.55] : 0.35 }}
          transition={{ duration: 0.65 + (index % 5) * 0.08, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
    </div>
  );
}
