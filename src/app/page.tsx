import Link from "next/link";
import { ArrowRight, Bot, Mic2, MonitorCog } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { AIOrb } from "@/components/ai-orb";

export default function LandingPage() {
  return (
    <AppShell>
      <section className="grid min-h-[calc(100vh-2rem)] items-center gap-8 overflow-hidden rounded-lg border border-white/10 bg-black/25 p-6 md:p-10 xl:grid-cols-[1fr_420px]">
        <div>
          <p className="text-xs uppercase tracking-[0.38em] text-emerald-200">Gemini powered desktop AI</p>
          <h1 className="mt-5 max-w-4xl text-5xl font-semibold leading-tight text-white md:text-7xl">
            Astra
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-300">
            A multilingual AI desktop assistant for natural chat, voice commands, Windows app launch, website automation, Google search, WhatsApp Web handoff, and local memory.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/dashboard" className="inline-flex h-10 items-center justify-center gap-2 rounded-md bg-violet-500 px-4 text-sm font-semibold text-white shadow-glow transition hover:bg-violet-400">
              <Bot size={18} /> Enter dashboard <ArrowRight size={18} />
            </Link>
            <Link href="/voice" className="inline-flex h-10 items-center justify-center gap-2 rounded-md border border-white/10 bg-white/5 px-4 text-sm font-semibold text-slate-100 hover:bg-white/10">
              <Mic2 size={18} /> Voice mode
            </Link>
          </div>
          <div className="mt-10 grid gap-3 md:grid-cols-3">
            {[
              ["Hindi + Hinglish", "Chrome open karo, message bhejo, search karo."],
              ["Gemini 2.5", "Flash by default with Pro available in settings."],
              ["Electron automation", "Windows apps, folders, websites, and files."]
            ].map(([title, body]) => (
              <div key={title} className="rounded-lg border border-white/10 bg-white/5 p-4">
                <MonitorCog className="mb-3 text-emerald-200" size={20} />
                <h3 className="font-semibold text-white">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-400">{body}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="grid place-items-center">
          <AIOrb />
        </div>
      </section>
    </AppShell>
  );
}
