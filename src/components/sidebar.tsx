"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bot, History, Home, MessageSquareText, Mic2, Settings, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

const nav = [
  { href: "/", label: "Home", icon: Home },
  { href: "/dashboard", label: "Dashboard", icon: Sparkles },
  { href: "/chat", label: "Chat", icon: MessageSquareText },
  { href: "/voice", label: "Voice", icon: Mic2 },
  { href: "/history", label: "History", icon: History },
  { href: "/settings", label: "Settings", icon: Settings }
];

export function Sidebar() {
  const pathname = usePathname();
  return (
    <aside className="glass fixed left-4 top-4 z-30 hidden h-[calc(100vh-2rem)] w-64 rounded-lg p-4 lg:block">
      <Link href="/dashboard" className="flex items-center gap-3 rounded-md px-2 py-3">
        <span className="grid h-10 w-10 place-items-center rounded-md bg-violet-500 shadow-glow"><Bot size={22} /></span>
        <span>
          <span className="block text-sm font-semibold tracking-wide text-white">ASTRA</span>
          <span className="text-xs text-slate-400">Gemini Desktop OS</span>
        </span>
      </Link>
      <nav className="mt-8 space-y-2">
        {nav.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href;
          return (
            <Link key={item.href} href={item.href} className={cn("flex items-center gap-3 rounded-md px-3 py-2.5 text-sm text-slate-300 transition hover:bg-white/10 hover:text-white", active && "bg-white/12 text-white ring-1 ring-white/10")}>
              <Icon size={18} />
              {item.label}
            </Link>
          );
        })}
      </nav>
      <div className="absolute bottom-4 left-4 right-4 rounded-lg border border-emerald-200/20 bg-emerald-200/10 p-3 text-xs text-emerald-100">
        Voice stack: Web Speech API with en-US and hi-IN switching.
      </div>
    </aside>
  );
}
