"use client";

import { NexusTopNav } from "@/components/nexus/NexusTopNav";
import { NexusSidebar } from "@/components/nexus/NexusSidebar";
import { CopilotPanel } from "@/components/nexus/CopilotPanel";
import { PresentationMode } from "@/components/nexus/PresentationMode";
import { ToastHost } from "@/components/nexus/Toast";
import { useLiveStoreTick } from "@/components/nexus/useLiveStoreTick";
import { useNexusStore } from "@/lib/nexus-store";
import { cn } from "@/lib/utils";

function LiveStoreTicker() {
  useLiveStoreTick(3800);
  return null;
}

export default function PlatformLayout({ children }: { children: React.ReactNode }) {
  const collapsed = useNexusStore((s) => s.sidebarCollapsed);

  return (
    <div className="min-h-screen bg-background">
      <LiveStoreTicker />
      <NexusTopNav />
      <NexusSidebar />
      <CopilotPanel />
      <PresentationMode />
      <ToastHost />
      <main
        className={cn(
          "pt-14 transition-all duration-300 min-h-screen",
          "pl-0 lg:transition-[padding]",
          collapsed ? "lg:pl-[68px]" : "lg:pl-[248px]"
        )}
      >
        <div className="p-4 sm:p-6 lg:p-8 max-w-[1600px] mx-auto">{children}</div>
      </main>
    </div>
  );
}
