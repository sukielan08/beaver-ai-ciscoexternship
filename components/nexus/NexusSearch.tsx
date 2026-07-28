"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { LOCATIONS } from "@/lib/nexus-data";
import { cn } from "@/lib/utils";

type SearchItem = {
  id: string;
  label: string;
  subtitle: string;
  href: string;
  category: "Location" | "Page" | "Insight";
};

const PAGES: SearchItem[] = [
  { id: "page-dashboard", label: "Dashboard", subtitle: "AI Operations Pulse", href: "/dashboard", category: "Page" },
  { id: "page-operations", label: "Operations", subtitle: "Predictive demand & traffic", href: "/operations", category: "Page" },
  { id: "page-food", label: "Food Intelligence", subtitle: "Production & waste optimization", href: "/food", category: "Page" },
  { id: "page-inventory", label: "Inventory", subtitle: "Stock levels & forecasts", href: "/inventory", category: "Page" },
  { id: "page-staffing", label: "Staffing", subtitle: "Labor & capacity planning", href: "/staffing", category: "Page" },
  { id: "page-locations", label: "Locations", subtitle: "All travel centers", href: "/locations", category: "Page" },
  { id: "page-sustainability", label: "Sustainability", subtitle: "Waste & energy metrics", href: "/sustainability", category: "Page" },
  { id: "page-command", label: "Buc-ee's AI", subtitle: "Conversational operations AI", href: "/command-center", category: "Page" },
  { id: "page-guest", label: "Customer Dashboard", subtitle: "In-store guest concierge tablet", href: "/customer-dashboard", category: "Page" },
  { id: "page-simulations", label: "Simulations", subtitle: "Scenario forecasting engine", href: "/simulations", category: "Page" },
  { id: "page-security", label: "Security", subtitle: "Cisco AI Defense", href: "/security", category: "Page" },
  { id: "page-reports", label: "Reports", subtitle: "Exports & summaries", href: "/reports", category: "Page" },
  { id: "page-settings", label: "Settings", subtitle: "Theme, role, preferences", href: "/settings", category: "Page" },
];

const INSIGHTS: SearchItem[] = [
  { id: "insight-waste", label: "Food waste alerts", subtitle: "High-risk SKUs & locations", href: "/food", category: "Insight" },
  { id: "insight-staffing", label: "Staffing gaps", subtitle: "Locations needing surge labor", href: "/staffing", category: "Insight" },
  { id: "insight-security", label: "Security events", subtitle: "Blocked prompts & anomalies", href: "/security", category: "Insight" },
  { id: "insight-sim", label: "Holiday weekend forecast", subtitle: "Run Memorial Day scenario", href: "/simulations", category: "Insight" },
];

function buildIndex(): SearchItem[] {
  const locations: SearchItem[] = LOCATIONS.map((loc) => ({
    id: loc.id,
    label: loc.name,
    subtitle: `${loc.city}, ${loc.state} · ${loc.status}`,
    href: `/locations/${loc.id}`,
    category: "Location",
  }));
  return [...locations, ...PAGES, ...INSIGHTS];
}

function scoreItem(item: SearchItem, q: string): number {
  const query = q.toLowerCase().trim();
  if (!query) return 0;
  const label = item.label.toLowerCase();
  const subtitle = item.subtitle.toLowerCase();
  const category = item.category.toLowerCase();
  if (label === query) return 100;
  if (label.startsWith(query)) return 90;
  if (label.includes(query)) return 75;
  if (subtitle.includes(query)) return 55;
  if (category.includes(query)) return 40;
  // multi-word fuzzy: all tokens must appear somewhere
  const tokens = query.split(/\s+/).filter(Boolean);
  if (tokens.every((t) => label.includes(t) || subtitle.includes(t))) return 50;
  return 0;
}

export function NexusSearch() {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const index = useMemo(() => buildIndex(), []);

  const results = useMemo(() => {
    if (!query.trim()) {
      return index.filter((i) => i.category === "Page").slice(0, 6);
    }
    return index
      .map((item) => ({ item, score: scoreItem(item, query) }))
      .filter((r) => r.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 8)
      .map((r) => r.item);
  }, [index, query]);

  const close = useCallback(() => {
    setOpen(false);
    setQuery("");
    setActive(0);
    inputRef.current?.blur();
  }, []);

  const go = useCallback(
    (item: SearchItem) => {
      router.push(item.href);
      close();
    },
    [router, close]
  );

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen(true);
        setTimeout(() => inputRef.current?.focus(), 0);
      }
      if (e.key === "Escape" && open) {
        e.preventDefault();
        close();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, close]);

  useEffect(() => {
    setActive(0);
  }, [query]);

  function onKeyDown(e: React.KeyboardEvent) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((i) => Math.min(i + 1, Math.max(results.length - 1, 0)));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter" && results[active]) {
      e.preventDefault();
      go(results[active]);
    } else if (e.key === "Escape") {
      e.preventDefault();
      close();
    }
  }

  return (
    <div className="relative w-full">
      <svg
        className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-tertiary pointer-events-none z-10"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <circle cx="11" cy="11" r="8" />
        <path d="M21 21l-4.35-4.35" />
      </svg>
      <input
        ref={inputRef}
        type="text"
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          setOpen(true);
        }}
        onFocus={() => setOpen(true)}
        onKeyDown={onKeyDown}
        placeholder="Search locations, pages..."
        className="w-full h-9 pl-10 pr-16 rounded-xl bg-surface-elevated border border-border text-sm text-text-primary placeholder:text-text-tertiary focus:outline-none focus:border-bucees-red/40 focus:ring-2 focus:ring-bucees-red/10 transition-all"
        aria-label="Search"
        aria-expanded={open}
        aria-autocomplete="list"
        role="combobox"
      />
      <kbd className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] text-text-tertiary bg-surface px-1.5 py-0.5 rounded border border-border pointer-events-none">
        ⌘K
      </kbd>

      <AnimatePresence>
        {open && (
          <>
            <div className="fixed inset-0 z-40" onClick={close} aria-hidden />
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.15 }}
              className="absolute left-0 right-0 top-[calc(100%+6px)] z-50 rounded-xl border border-border bg-surface shadow-xl overflow-hidden"
              role="listbox"
            >
              <div className="px-3 py-2 border-b border-border">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-text-tertiary">
                  {query.trim() ? `Results for “${query.trim()}”` : "Quick jump"}
                </p>
              </div>
              {results.length === 0 ? (
                <p className="px-4 py-6 text-sm text-text-secondary text-center">
                  No matches. Try a city, page, or “waste”.
                </p>
              ) : (
                <ul className="max-h-72 overflow-y-auto py-1">
                  {results.map((item, i) => (
                    <li key={item.id}>
                      <button
                        type="button"
                        role="option"
                        aria-selected={i === active}
                        onMouseEnter={() => setActive(i)}
                        onClick={() => go(item)}
                        className={cn(
                          "w-full flex items-center gap-3 px-3 py-2.5 text-left transition-colors",
                          i === active ? "bg-bucees-red-dim" : "hover:bg-surface-hover"
                        )}
                      >
                        <span
                          className={cn(
                            "shrink-0 text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded border",
                            item.category === "Location" && "text-bucees-red border-bucees-red/25 bg-bucees-red-dim",
                            item.category === "Page" && "text-text-secondary border-border bg-surface-elevated",
                            item.category === "Insight" && "text-warning border-warning/25 bg-warning-dim"
                          )}
                        >
                          {item.category === "Location" ? "LOC" : item.category === "Page" ? "PAGE" : "AI"}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className={cn("block text-sm font-medium truncate", i === active && "text-bucees-red")}>
                            {item.label}
                          </span>
                          <span className="block text-[11px] text-text-tertiary truncate">{item.subtitle}</span>
                        </span>
                        {i === active && (
                          <span className="text-[10px] text-text-tertiary shrink-0">↵</span>
                        )}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
              <div className="px-3 py-2 border-t border-border flex items-center gap-3 text-[10px] text-text-tertiary">
                <span>↑↓ navigate</span>
                <span>↵ open</span>
                <span>esc close</span>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
