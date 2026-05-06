import { cn } from "@/lib/utils";

export function GlassCard({ className, children }: { className?: string; children: React.ReactNode }) {
  return <section className={cn("glass rounded-lg", className)}>{children}</section>;
}
