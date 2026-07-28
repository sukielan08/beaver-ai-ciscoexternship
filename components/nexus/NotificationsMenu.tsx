"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { useNexusStore } from "@/lib/nexus-store";
import { cn } from "@/lib/utils";

type Notification = {
  id: string;
  title: string;
  body: string;
  time: string;
  severity: "critical" | "warning" | "info";
  href: string;
  unread?: boolean;
  category: "demandSurges" | "wasteRisks" | "securityThreats" | "aiRecommendations";
};

const NOTIFICATIONS: Notification[] = [
  {
    id: "n1",
    title: "Athens at critical capacity",
    body: "Traffic density 92% — surge staffing recommended.",
    time: "2m ago",
    severity: "critical",
    href: "/locations/loc-008",
    unread: true,
    category: "demandSurges",
  },
  {
    id: "n2",
    title: "Food waste rising in Texas",
    body: "Temple +14% week-over-week on breakfast overproduction.",
    time: "18m ago",
    severity: "warning",
    href: "/food",
    unread: true,
    category: "wasteRisks",
  },
  {
    id: "n3",
    title: "Prompt injection blocked",
    body: "Cisco AI Defense stopped a high-severity attempt.",
    time: "41m ago",
    severity: "critical",
    href: "/security",
    unread: true,
    category: "securityThreats",
  },
  {
    id: "n4",
    title: "Holiday weekend forecast ready",
    body: "Memorial Day projection: +34% network revenue.",
    time: "1h ago",
    severity: "info",
    href: "/simulations",
    unread: true,
    category: "aiRecommendations",
  },
  {
    id: "n5",
    title: "Daytona Beach staffing gap",
    body: "Evening register coverage below target.",
    time: "2h ago",
    severity: "warning",
    href: "/staffing",
    unread: true,
    category: "demandSurges",
  },
  {
    id: "n6",
    title: "Katy fuel wait climbing",
    body: "Gasoline islands averaging 4.2 min — diesel underused.",
    time: "3h ago",
    severity: "info",
    href: "/operations",
    category: "aiRecommendations",
  },
];

const severityDot = {
  critical: "bg-danger",
  warning: "bg-warning",
  info: "bg-bucees-red",
};

export function NotificationsMenu() {
  const router = useRouter();
  const prefs = useNexusStore((s) => s.notificationPrefs);
  const liveNotifications = useNexusStore((s) => s.liveNotifications);
  const markLiveNotificationRead = useNexusStore((s) => s.markLiveNotificationRead);
  const markAllLiveNotificationsRead = useNexusStore((s) => s.markAllLiveNotificationsRead);
  const [open, setOpen] = useState(false);
  const [staticItems, setStaticItems] = useState(NOTIFICATIONS);
  const rootRef = useRef<HTMLDivElement>(null);

  const items = [...liveNotifications, ...staticItems];
  const visible = items.filter((n) => prefs[n.category]);
  const unread = visible.filter((n) => n.unread).length;
  const badge = unread;

  useEffect(() => {
    function onDoc(e: MouseEvent) {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", onDoc);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDoc);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  function openItem(n: Notification) {
    if (n.id.startsWith("live-")) {
      markLiveNotificationRead(n.id);
    } else {
      setStaticItems((prev) => prev.map((x) => (x.id === n.id ? { ...x, unread: false } : x)));
    }
    setOpen(false);
    router.push(n.href);
  }

  function markAllRead() {
    markAllLiveNotificationsRead();
    setStaticItems((prev) => prev.map((x) => ({ ...x, unread: false })));
  }

  return (
    <div className="relative" ref={rootRef}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label="Notifications"
        aria-expanded={open}
        className={cn(
          "relative w-9 h-9 rounded-xl border flex items-center justify-center transition-colors",
          open
            ? "bg-bucees-red-dim text-bucees-red border-bucees-red/30"
            : "bg-surface-elevated text-text-secondary hover:text-text-primary border-border"
        )}
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 01-3.46 0" />
        </svg>
        {badge > 0 && (
          <span className="absolute -top-0.5 -right-0.5 min-w-4 h-4 px-0.5 rounded-full bg-bucees-red text-[9px] font-bold text-white flex items-center justify-center">
            {badge}
          </span>
        )}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.15 }}
            className="absolute right-0 top-[calc(100%+8px)] z-[60] w-[min(100vw-1.5rem,360px)] rounded-2xl border border-border bg-surface shadow-2xl shadow-black/10 overflow-hidden"
          >
            <div className="px-4 py-3 border-b border-border flex items-center justify-between gap-3">
              <div>
                <p className="text-sm font-semibold">Notifications</p>
                <p className="text-[11px] text-text-tertiary">
                  {unread > 0 ? `${unread} unread alerts` : "You're all caught up"}
                </p>
              </div>
              {unread > 0 && (
                <button
                  type="button"
                  onClick={markAllRead}
                  className="text-[11px] font-semibold text-bucees-red hover:underline"
                >
                  Mark all read
                </button>
              )}
            </div>

            <ul className="max-h-[360px] overflow-y-auto">
              {visible.length === 0 ? (
                <li className="px-4 py-8 text-center text-sm text-text-secondary">
                  No notifications for your current preferences.
                </li>
              ) : (
                visible.map((n) => (
                <li key={n.id} className="border-b border-border last:border-b-0">
                  <button
                    type="button"
                    onClick={() => openItem(n)}
                    className={cn(
                      "w-full text-left px-4 py-3.5 hover:bg-surface-hover transition-colors flex gap-3",
                      n.unread && "bg-bucees-red-dim/40"
                    )}
                  >
                    <span className={cn("mt-1.5 w-2 h-2 rounded-full shrink-0", severityDot[n.severity])} />
                    <span className="min-w-0 flex-1">
                      <span className="flex items-start justify-between gap-2">
                        <span className="text-sm font-medium leading-snug">{n.title}</span>
                        <span className="text-[10px] text-text-tertiary shrink-0 tabular-nums">{n.time}</span>
                      </span>
                      <span className="block text-xs text-text-secondary mt-1 leading-relaxed">{n.body}</span>
                    </span>
                  </button>
                </li>
              ))
              )}
            </ul>

            <div className="px-4 py-3 border-t border-border bg-surface-elevated/50">
              <Link
                href="/dashboard"
                onClick={() => setOpen(false)}
                className="text-xs font-semibold text-bucees-red hover:underline"
              >
                View operations pulse →
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
