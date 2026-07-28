"use client";

import Link from "next/link";
import { useNexusStore } from "@/lib/nexus-store";
import { GLOBAL_KPIS } from "@/lib/nexus-data";
import { BucEesLogo, CiscoBadge } from "@/components/nexus/BucEesLogo";
import { NexusSearch } from "@/components/nexus/NexusSearch";
import { NotificationsMenu } from "@/components/nexus/NotificationsMenu";
import { cn } from "@/lib/utils";

export function NexusTopNav() {
  const { role, theme, setTheme, setCopilotOpen, copilotOpen, setMobileMenuOpen } = useNexusStore();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 h-14 border-b border-border glass">
      <div className="h-full px-3 sm:px-4 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setMobileMenuOpen(true)}
            className="lg:hidden w-9 h-9 rounded-xl flex items-center justify-center text-text-secondary hover:bg-surface-hover transition-colors"
            aria-label="Open menu"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M3 12h18M3 6h18M3 18h18"/>
            </svg>
          </button>
          <Link href="/dashboard">
            <BucEesLogo size="sm" showText className="hidden sm:flex" />
            <BucEesLogo size="sm" showText={false} className="sm:hidden" />
          </Link>
          <CiscoBadge className="hidden xl:inline-flex" />
        </div>

        <div className="flex-1 max-w-sm mx-2 min-w-0">
          <NexusSearch />
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <span className="hidden lg:flex items-center gap-1.5 text-xs text-success mr-1">
            <span className="w-1.5 h-1.5 rounded-full bg-success" style={{ animation: "live-pulse 2s infinite" }} />
            {GLOBAL_KPIS.locationsOnline} online
          </span>

          <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="w-9 h-9 rounded-xl border border-border bg-surface-elevated flex items-center justify-center text-text-secondary hover:text-text-primary transition-colors"
            aria-label="Toggle theme"
          >
            {theme === "dark" ? (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2"/></svg>
            ) : (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"/></svg>
            )}
          </button>

          <button
            onClick={() => setCopilotOpen(!copilotOpen)}
            className={cn(
              "flex items-center justify-center gap-1.5 h-9 px-2.5 sm:px-3 rounded-xl text-sm font-medium transition-all",
              copilotOpen
                ? "bg-bucees-red-dim text-bucees-red border border-bucees-red/30"
                : "bg-surface-elevated text-text-secondary hover:text-text-primary border border-border"
            )}
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M12 2a4 4 0 014 4c0 1.95-1.4 3.57-3.25 3.92L12 22l-.75-12.08A4.001 4.001 0 0112 2z"/>
            </svg>
            <span className="hidden sm:inline">Buc-ee's AI</span>
          </button>

          <NotificationsMenu />

          <Link
            href="/settings"
            className="w-9 h-9 rounded-xl bg-gradient-to-br from-bucees-red to-bucees-red-dark flex items-center justify-center text-white text-[10px] font-bold ring-2 ring-bucees-red/20 hover:opacity-90 transition-opacity"
            title="Open settings"
          >
            {role === "corporate" ? "CO" : "TM"}
          </Link>
        </div>
      </div>
    </header>
  );
}
