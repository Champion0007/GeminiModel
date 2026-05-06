"use client";

import { CheckCircle2, Clock, XCircle } from "lucide-react";
import { GlassCard } from "@/components/ui/glass-card";
import { useAssistantStore } from "@/store/assistant-store";

export function HistoryPanel() {
  const history = useAssistantStore((state) => state.memory.automationHistory);
  return (
    <GlassCard className="min-h-[680px] p-6">
      <header>
        <p className="text-xs uppercase tracking-[0.3em] text-emerald-200">automation log</p>
        <h1 className="mt-2 text-3xl font-semibold">Command History</h1>
      </header>
      <div className="mt-6 space-y-3">
        {history.length === 0 ? <p className="text-slate-400">No desktop automations yet.</p> : history.map((event) => {
          const Icon = event.status === "success" ? CheckCircle2 : event.status === "error" ? XCircle : Clock;
          return (
            <article key={event.id} className="rounded-lg border border-white/10 bg-white/5 p-4">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-semibold text-white">{event.command}</p>
                  <p className="mt-1 text-sm text-slate-300">{event.result}</p>
                  <p className="mt-2 text-xs text-slate-500">{new Date(event.createdAt).toLocaleString()}</p>
                </div>
                <Icon className={event.status === "success" ? "text-emerald-200" : "text-red-300"} />
              </div>
            </article>
          );
        })}
      </div>
    </GlassCard>
  );
}
