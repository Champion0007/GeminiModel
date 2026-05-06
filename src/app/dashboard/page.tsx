import { BrainCircuit, Languages, Mic2, Zap } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { AIOrb } from "@/components/ai-orb";
import { GlassCard } from "@/components/ui/glass-card";
import { ChatPanel } from "@/features/chat/chat-panel";
import { VoiceVisualizer } from "@/components/voice-visualizer";

export default function DashboardPage() {
  return (
    <AppShell>
      <div className="grid gap-4 xl:grid-cols-[1fr_460px]">
        <div className="space-y-4">
          <GlassCard className="p-6">
            <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
              <div>
                <p className="text-xs uppercase tracking-[0.35em] text-emerald-200">assistant core online</p>
                <h1 className="mt-2 text-4xl font-semibold">Gemini Desktop Command Center</h1>
                <p className="mt-3 max-w-2xl text-slate-300">Speak in English, Hindi, or Hinglish. Astra detects intent, replies naturally, and routes safe actions into Electron desktop automation.</p>
              </div>
              <AIOrb size="small" />
            </div>
          </GlassCard>
          <div className="grid gap-4 md:grid-cols-4">
            {[
              [BrainCircuit, "Gemini", "2.5 Flash ready"],
              [Mic2, "Voice", "STT + TTS"],
              [Languages, "Language", "Auto / en-US / hi-IN"],
              [Zap, "Actions", "Apps + websites"]
            ].map(([Icon, label, value]) => {
              const TypedIcon = Icon as typeof BrainCircuit;
              return (
                <GlassCard key={label as string} className="p-4">
                  <TypedIcon className="text-emerald-200" />
                  <p className="mt-4 text-sm text-slate-400">{label as string}</p>
                  <p className="mt-1 font-semibold text-white">{value as string}</p>
                </GlassCard>
              );
            })}
          </div>
          <GlassCard className="p-5">
            <VoiceVisualizer />
          </GlassCard>
        </div>
        <ChatPanel compact />
      </div>
    </AppShell>
  );
}
