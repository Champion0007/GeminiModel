"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { X } from "lucide-react";
import { useState } from "react";
import { useToastState } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

export function Providers({ children }: { children: React.ReactNode }) {
  const [client] = useState(() => new QueryClient());
  const { toasts, dismiss } = useToastState();

  return (
    <QueryClientProvider client={client}>
      {children}
      <div className="fixed right-5 top-5 z-50 flex w-96 max-w-[calc(100vw-2rem)] flex-col gap-3">
        {toasts.map((toast) => (
          <div key={toast.id} className={cn("glass rounded-lg p-4 text-sm", toast.variant === "error" && "border-red-400/40", toast.variant === "success" && "border-emerald-300/40")}>
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-semibold text-white">{toast.title}</p>
                {toast.description ? <p className="mt-1 text-slate-300">{toast.description}</p> : null}
              </div>
              <button aria-label="Dismiss toast" onClick={() => dismiss(toast.id)} className="rounded p-1 text-slate-400 hover:bg-white/10 hover:text-white">
                <X size={16} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </QueryClientProvider>
  );
}
