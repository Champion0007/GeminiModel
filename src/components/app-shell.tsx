import { Sidebar } from "@/components/sidebar";
import { FloatingDock } from "@/components/floating-dock";

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <main className="min-h-screen bg-void bg-assistant-radial text-white">
      <div className="pointer-events-none fixed inset-0 bg-[linear-gradient(rgba(255,255,255,.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.035)_1px,transparent_1px)] bg-[size:44px_44px] opacity-30" />
      <Sidebar />
      <div className="relative mx-auto min-h-screen max-w-7xl px-4 py-4 lg:pl-72">
        {children}
      </div>
      <FloatingDock />
    </main>
  );
}
