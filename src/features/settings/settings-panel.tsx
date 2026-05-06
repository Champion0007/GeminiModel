"use client";

import { useEffect, useState } from "react";
import { Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/glass-card";
import { SUPPORTED_LANGUAGES } from "@/config/assistant";
import { toast } from "@/hooks/use-toast";
import { useAssistantStore } from "@/store/assistant-store";
import type { GeminiModel } from "@/types/assistant";

export function SettingsPanel() {
  const { settings, updateSettings } = useAssistantStore();
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);

  useEffect(() => {
    const load = () => setVoices(window.speechSynthesis?.getVoices?.() ?? []);
    load();
    window.speechSynthesis?.addEventListener("voiceschanged", load);
    return () => window.speechSynthesis?.removeEventListener("voiceschanged", load);
  }, []);

  return (
    <GlassCard className="p-6">
      <header>
        <p className="text-xs uppercase tracking-[0.3em] text-emerald-200">control room</p>
        <h1 className="mt-2 text-3xl font-semibold">Settings</h1>
      </header>
      <div className="mt-8 grid gap-5 lg:grid-cols-2">
        <Field label="Gemini API key">
          <input type="password" value={settings.apiKey} onChange={(event) => updateSettings({ apiKey: event.target.value })} placeholder="Stored locally in browser memory" className="input" />
        </Field>
        <Field label="Model">
          <select value={settings.model} onChange={(event) => updateSettings({ model: event.target.value as GeminiModel })} className="input">
            <option value="gemini-2.5-flash">Gemini 2.5 Flash</option>
            <option value="gemini-2.5-pro">Gemini 2.5 Pro</option>
          </select>
        </Field>
        <Field label="Language">
          <select value={settings.language} onChange={(event) => updateSettings({ language: event.target.value as typeof settings.language })} className="input">
            {SUPPORTED_LANGUAGES.map((language) => <option key={language.value} value={language.value}>{language.label}</option>)}
          </select>
        </Field>
        <Field label="TTS voice">
          <select value={settings.voiceName} onChange={(event) => updateSettings({ voiceName: event.target.value })} className="input">
            <option value="">Auto voice</option>
            {voices.map((voice) => <option key={`${voice.name}-${voice.lang}`} value={voice.name}>{voice.name} ({voice.lang})</option>)}
          </select>
        </Field>
        <Toggle label="Auto speak responses" checked={settings.autoSpeak} onChange={(value) => updateSettings({ autoSpeak: value })} />
        <Toggle label="Wake word simulation" checked={settings.wakeWordEnabled} onChange={(value) => updateSettings({ wakeWordEnabled: value })} />
        <Field label="Wake word">
          <input value={settings.wakeWord} onChange={(event) => updateSettings({ wakeWord: event.target.value })} className="input" />
        </Field>
        <Field label="Theme">
          <select value={settings.theme} onChange={(event) => updateSettings({ theme: event.target.value as typeof settings.theme })} className="input">
            <option value="blackout">Blackout neon</option>
            <option value="dark">Dark glass</option>
          </select>
        </Field>
      </div>
      <Button className="mt-8" onClick={() => toast({ title: "Settings saved", description: "Preferences are persisted locally.", variant: "success" })}>
        <Save size={17} /> Save settings
      </Button>
    </GlassCard>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return <label className="block text-sm text-slate-300"><span className="mb-2 block text-slate-200">{label}</span>{children}</label>;
}

function Toggle({ label, checked, onChange }: { label: string; checked: boolean; onChange: (value: boolean) => void }) {
  return (
    <label className="flex h-[74px] items-center justify-between rounded-lg border border-white/10 bg-white/5 px-4 text-sm text-slate-200">
      {label}
      <input type="checkbox" checked={checked} onChange={(event) => onChange(event.target.checked)} className="h-5 w-5 accent-violet-500" />
    </label>
  );
}
