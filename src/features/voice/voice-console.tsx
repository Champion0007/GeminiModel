"use client";

import { useCallback } from "react";
import { Mic, MicOff, Volume2, VolumeX } from "lucide-react";
import { AIOrb } from "@/components/ai-orb";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/glass-card";
import { VoiceVisualizer } from "@/components/voice-visualizer";
import { useAssistantChat } from "@/features/chat/use-assistant-chat";
import { toast } from "@/hooks/use-toast";
import { useSpeechRecognition } from "@/hooks/use-speech-recognition";
import { useAssistantStore } from "@/store/assistant-store";
import { stopSpeaking } from "@/voice/speech";

export function VoiceConsole() {
  const { settings, isListening, isSpeaking, transcript, setListening, setTranscript, setSpeaking } = useAssistantStore();
  const { submit } = useAssistantChat();

  const onFinal = useCallback((text: string) => {
    setTranscript(text);
    const normalized = text.toLowerCase();
    if (settings.wakeWordEnabled && !normalized.includes(settings.wakeWord.toLowerCase())) return;
    const withoutWake = settings.wakeWordEnabled ? text.replace(new RegExp(settings.wakeWord, "i"), "").trim() : text;
    submit(withoutWake || text, "voice");
  }, [setTranscript, settings.wakeWord, settings.wakeWordEnabled, submit]);

  const recognition = useSpeechRecognition(settings.language, onFinal, setTranscript);

  function toggleListening() {
    try {
      if (isListening) {
        recognition.stop();
        setListening(false);
      } else {
        recognition.start();
        setListening(true);
        toast({ title: "Listening", description: settings.language === "hi-IN" ? "Hindi/Hinglish voice mode active." : "English voice mode active." });
      }
    } catch (error) {
      toast({ title: "Voice unavailable", description: error instanceof Error ? error.message : "Speech recognition failed", variant: "error" });
    }
  }

  function stopVoice() {
    stopSpeaking();
    setSpeaking(false);
  }

  return (
    <GlassCard className="min-h-[680px] p-6">
      <div className="grid gap-8 xl:grid-cols-[1fr_360px]">
        <div className="grid place-items-center rounded-lg border border-white/10 bg-black/20 p-8">
          <AIOrb />
          <VoiceVisualizer />
          <p className="mt-6 max-w-2xl text-center text-lg text-slate-200">
            {transcript || "Tap the mic and speak naturally: English, Hindi, ya Hinglish sab chalega."}
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button onClick={toggleListening} className="h-12">
              {isListening ? <MicOff size={18} /> : <Mic size={18} />}
              {isListening ? "Stop listening" : "Start listening"}
            </Button>
            <Button variant="ghost" onClick={stopVoice} disabled={!isSpeaking} className="h-12">
              {isSpeaking ? <VolumeX size={18} /> : <Volume2 size={18} />}
              Stop speech
            </Button>
          </div>
        </div>
        <div className="space-y-4">
          <div className="rounded-lg border border-white/10 bg-white/5 p-4">
            <p className="text-xs uppercase tracking-[0.26em] text-emerald-200">voice pipeline</p>
            {["SpeechRecognition", "Language detection", "Gemini intent JSON", "Electron executor", "SpeechSynthesis"].map((step, index) => (
              <div key={step} className="mt-4 flex items-center gap-3">
                <span className="grid h-8 w-8 place-items-center rounded-md bg-violet-500/25 text-sm text-violet-100">{index + 1}</span>
                <span className="text-sm text-slate-200">{step}</span>
              </div>
            ))}
          </div>
          <div className="rounded-lg border border-white/10 bg-white/5 p-4 text-sm text-slate-300">
            Wake word: <span className="font-semibold text-white">{settings.wakeWordEnabled ? settings.wakeWord : "Disabled"}</span>
          </div>
        </div>
      </div>
    </GlassCard>
  );
}
