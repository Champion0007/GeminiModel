"use client";

import Link from "next/link";
import { History, Home, MessageSquareText, Mic2, Settings } from "lucide-react";

const items = [
  { href: "/", icon: Home, label: "Home" },
  { href: "/chat", icon: MessageSquareText, label: "Chat" },
  { href: "/voice", icon: Mic2, label: "Voice" },
  { href: "/history", icon: History, label: "History" },
  { href: "/settings", icon: Settings, label: "Settings" }
];

export function FloatingDock() {
  return (
    <nav className="glass fixed bottom-4 left-1/2 z-40 flex -translate-x-1/2 gap-1 rounded-lg p-2 lg:hidden">
      {items.map((item) => {
        const Icon = item.icon;
        return (
          <Link key={item.href} aria-label={item.label} href={item.href} className="grid h-11 w-11 place-items-center rounded-md text-slate-200 hover:bg-white/10">
            <Icon size={19} />
          </Link>
        );
      })}
    </nav>
  );
}
