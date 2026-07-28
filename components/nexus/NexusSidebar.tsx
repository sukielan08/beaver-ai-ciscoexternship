"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useNexusStore } from "@/lib/nexus-store";
import { BucEesLogo } from "@/components/nexus/BucEesLogo";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { href: "/dashboard", label: "Dashboard", Icon: IconDashboard },
  { href: "/operations", label: "Operations", Icon: IconOperations },
  { href: "/food", label: "Food Intelligence", Icon: IconFood },
  { href: "/inventory", label: "Inventory", Icon: IconInventory },
  { href: "/staffing", label: "Staffing", Icon: IconStaffing },
  { href: "/locations", label: "Locations", Icon: IconLocations },
  { href: "/sustainability", label: "Sustainability", Icon: IconSustainability },
  { href: "/command-center", label: "Buc-ee's AI", Icon: IconAI, highlight: true },
  { href: "/customer-dashboard", label: "Customer Dashboard", Icon: IconGuest },
  { href: "/simulations", label: "Simulations", Icon: IconSimulations },
  { href: "/security", label: "Security", Icon: IconSecurity },
  { href: "/reports", label: "Reports", Icon: IconReports },
  { href: "/settings", label: "Settings", Icon: IconSettings },
];

function NavContent({ onNavigate, expanded = false }: { onNavigate?: () => void; expanded?: boolean }) {
  const pathname = usePathname();
  const { sidebarCollapsed, role } = useNexusStore();
  const showLabels = expanded || !sidebarCollapsed;
  const managerHidden = new Set(["/simulations", "/reports", "/sustainability"]);
  const items =
    role === "manager" ? NAV_ITEMS.filter((item) => !managerHidden.has(item.href)) : NAV_ITEMS;

  return (
    <>
      {showLabels ? (
        <p className="text-[10px] font-bold uppercase tracking-widest text-text-tertiary px-3 mb-3">
          {role === "corporate" ? "Corporate Operations" : "Travel Center Manager"}
        </p>
      ) : null}
      <nav className="space-y-0.5">
        {items.map((item) => {
          const active = pathname === item.href || pathname.startsWith(item.href + "/");
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-xl text-[13px] font-medium transition-all",
                active
                  ? "bg-bucees-red-dim text-bucees-red border border-bucees-red/20 shadow-sm shadow-bucees-red/5"
                  : "text-text-secondary hover:text-text-primary hover:bg-surface-hover",
                item.highlight && !active && "border border-transparent hover:border-bucees-red/15"
              )}
              title={showLabels ? undefined : item.label}
            >
              <item.Icon className="w-[18px] h-[18px] shrink-0" />
              {showLabels && <span className="truncate">{item.label}</span>}
            </Link>
          );
        })}
      </nav>
    </>
  );
}

export function NexusSidebar() {
  const { sidebarCollapsed, toggleSidebar, mobileMenuOpen, setMobileMenuOpen } = useNexusStore();

  return (
    <>
      <aside className={cn(
        "fixed left-0 top-14 bottom-0 z-40 hidden lg:flex flex-col border-r border-border bg-surface/95 backdrop-blur-xl transition-all duration-300",
        sidebarCollapsed ? "w-[68px]" : "w-[248px]"
      )}>
        <div className="flex-1 overflow-y-auto py-4 px-3">
          <NavContent />
        </div>
        <button
          onClick={toggleSidebar}
          className="m-3 p-2 rounded-xl text-text-tertiary hover:text-text-primary hover:bg-surface-hover transition-colors"
          aria-label="Toggle sidebar"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            {sidebarCollapsed ? <path d="M9 18l6-6-6-6" /> : <path d="M15 18l-6-6 6-6" />}
          </svg>
        </button>
      </aside>

      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 z-50 lg:hidden"
              onClick={() => setMobileMenuOpen(false)}
            />
            <motion.aside
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ type: "spring", damping: 28, stiffness: 320 }}
              className="fixed left-0 top-0 bottom-0 w-[280px] z-[60] bg-surface border-r border-border lg:hidden flex flex-col"
            >
              <div className="p-4 border-b border-border">
                <BucEesLogo size="sm" />
              </div>
              <div className="flex-1 overflow-y-auto py-4 px-3">
                <NavContent onNavigate={() => setMobileMenuOpen(false)} expanded />
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

type IconProps = { className?: string };

function IconDashboard({ className }: IconProps) {
  return <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>;
}
function IconOperations({ className }: IconProps) {
  return <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4"/></svg>;
}
function IconFood({ className }: IconProps) {
  return <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M18 8h1a4 4 0 010 8h-1M2 8h16v9a4 4 0 01-4 4H6a4 4 0 01-4-4V8z"/></svg>;
}
function IconInventory({ className }: IconProps) {
  return <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z"/></svg>;
}
function IconStaffing({ className }: IconProps) {
  return <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/></svg>;
}
function IconLocations({ className }: IconProps) {
  return <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>;
}
function IconSustainability({ className }: IconProps) {
  return <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M11 20A7 7 0 019.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10z"/></svg>;
}
function IconAI({ className }: IconProps) {
  return <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 2a4 4 0 014 4c0 1.95-1.4 3.57-3.25 3.92L12 22l-.75-12.08A4.001 4.001 0 0112 2z"/></svg>;
}
function IconGuest({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="5" y="2" width="14" height="20" rx="2" />
      <path d="M9 18h6" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}
function IconSimulations({ className }: IconProps) {
  return <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/></svg>;
}
function IconSecurity({ className }: IconProps) {
  return <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>;
}
function IconReports({ className }: IconProps) {
  return <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><path d="M14 2v6h6"/></svg>;
}
function IconSettings({ className }: IconProps) {
  return <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="12" r="3"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2"/></svg>;
}
