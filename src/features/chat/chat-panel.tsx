"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import { motion } from "framer-motion";
import { Send, Sparkles, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/glass-card";
import { useAssistantChat } from "@/features/chat/use-assistant-chat";
import { useAssistantStore } from "@/store/assistant-store";
import { QUICK_ACTIONS } from "@/config/assistant";
import { cn } from "@/lib/utils";

export function ChatPanel({ compact = false }: { compact?: boolean }) {
  const [text, setText] = useState("");
  const { submit } = useAssistantChat();
  const { messages, isThinking, clearChat } = useAssistantStore();
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isThinking]);

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    submit(text);
    setText("");
  }

  return (
    <GlassCard className={cn("flex flex-col overflow-hidden", compact ? "h-[520px]" : "h-[calc(100vh-2rem)] min-h-[680px]")}>
      <header className="flex items-center justify-between border-b border-white/10 p-4">
        <div>
          <p className="text-xs uppercase tracking-[0.32em] text-emerald-200">live neural chat</p>
          <h2 className="mt-1 text-xl font-semibold">Astra Conversation</h2>
        </div>
        <Button variant="ghost" aria-label="Clear chat" onClick={clearChat}><Trash2 size={16} /> Clear</Button>
      </header>

      <div className="flex-1 space-y-4 overflow-y-auto p-4">
        {messages.length === 0 ? (
          <div className="grid h-full place-items-center text-center text-slate-300">
            <div>
              <Sparkles className="mx-auto mb-3 text-emerald-200" />
              <p className="text-lg font-semibold text-white">Ask in English, Hindi, or Hinglish.</p>
              <p className="mt-2 text-sm">Try “Chrome open karo” or “Search Google for Next.js 15 docs”.</p>
            </div>
          </div>
        ) : messages.map((message) => (
          <motion.div
            key={message.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            className={cn("flex", message.role === "user" ? "justify-end" : "justify-start")}
          >
            <div className={cn("max-w-[82%] rounded-lg px-4 py-3 text-sm leading-6", message.role === "user" ? "bg-violet-500 text-white" : "border border-white/10 bg-white/8 text-slate-100")}>
              <ReactMarkdown className="markdown">{message.content}</ReactMarkdown>
              {message.action && message.action.action !== "chat" ? (
                <p className="mt-2 rounded bg-black/25 px-2 py-1 text-xs text-emerald-100">{message.action.action}</p>
              ) : null}
            </div>
          </motion.div>
        ))}
        {isThinking ? <p className="text-sm text-emerald-200">Astra is thinking...</p> : null}
        <div ref={endRef} />
      </div>

      <div className="border-t border-white/10 p-4">
        <div className="mb-3 flex gap-2 overflow-x-auto pb-1">
          {QUICK_ACTIONS.map((action) => (
            <button key={action} onClick={() => submit(action)} className="shrink-0 rounded-md border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-slate-200 hover:bg-white/10">
              {action}
            </button>
          ))}
        </div>
        <form onSubmit={onSubmit} className="flex gap-2">
          <input
            value={text}
            onChange={(event) => setText(event.target.value)}
            placeholder="Speak or type a command..."
            className="h-12 flex-1 rounded-md border border-white/10 bg-black/35 px-4 text-sm text-white outline-none ring-emerald-200/0 transition placeholder:text-slate-500 focus:ring-2"
          />
          <Button type="submit" className="h-12"><Send size={17} /> Send</Button>
        </form>
      </div>
    </GlassCard>
  );
}
