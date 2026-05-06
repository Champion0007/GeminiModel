"use client";

import { motion } from "framer-motion";
import { useAssistantStore } from "@/store/assistant-store";
import { cn } from "@/lib/utils";

export function AIOrb({ size = "large" }: { size?: "large" | "small" }) {
  const { isListening, isSpeaking, isThinking } = useAssistantStore();
  const active = isListening || isSpeaking || isThinking;
  return (
    <div className={cn("relative grid place-items-center", size === "large" ? "h-72 w-72" : "h-28 w-28")}>
      {[0, 1, 2].map((ring) => (
        <motion.div
          key={ring}
          className="absolute rounded-full border border-violet-300/25"
          animate={{ scale: active ? [1, 1.18 + ring * 0.08, 1] : [1, 1.06, 1], opacity: active ? [0.35, 0.85, 0.35] : [0.18, 0.35, 0.18], rotate: 360 }}
          transition={{ duration: 3 + ring, repeat: Infinity, ease: "linear" }}
          style={{ inset: ring * 18 }}
        />
      ))}
      <motion.div
        className={cn("orb-core relative rounded-full shadow-glow", size === "large" ? "h-44 w-44" : "h-16 w-16")}
        animate={{ scale: active ? [1, 1.04, 0.98, 1] : [1, 1.02, 1], rotate: [0, 360] }}
        transition={{ duration: active ? 4 : 9, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="absolute inset-4 rounded-full border border-white/25" />
        <div className="absolute inset-0 rounded-full bg-black/10 mix-blend-overlay" />
      </motion.div>
    </div>
  );
}
