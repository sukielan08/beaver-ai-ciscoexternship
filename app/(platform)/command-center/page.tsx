"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { PageHeader } from "@/components/nexus/PageHeader";
import { BeaverNPC } from "@/components/nexus/VirtualBeaverAssistant";
import { COMMAND_PERSONAS, resolveCommandResponse } from "@/lib/nexus-data";
import { cn } from "@/lib/utils";

type Message = { role: "user" | "ai"; text: string; action?: string };

export default function CommandCenterPage() {
  const router = useRouter();
  const config = COMMAND_PERSONAS.manager;
  const [query, setQuery] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [typing, setTyping] = useState(false);
  const [waving, setWaving] = useState(true);

  useEffect(() => {
    const id = setInterval(() => {
      setWaving(true);
      setTimeout(() => setWaving(false), 2400);
    }, 7000);
    const stop = setTimeout(() => setWaving(false), 2400);
    return () => {
      clearInterval(id);
      clearTimeout(stop);
    };
  }, []);

  function handleSend(text: string) {
    if (!text.trim() || typing) return;
    setMessages((m) => [...m, { role: "user", text }]);
    setQuery("");
    setTyping(true);
    setWaving(true);
    setTimeout(() => setWaving(false), 2400);

    setTimeout(() => {
      const response = resolveCommandResponse(text, "manager");
      setMessages((m) => [...m, { role: "ai", text: response.text, action: response.action }]);
      setTyping(false);
    }, 1600);
  }

  return (
    <div className="space-y-6">
      <PageHeader
        badge="Buc-ee's AI"
        title="Buc-ee's AI"
        subtitle="Store Manager operations intelligence — explainable decisions secured by Cisco AI Defense."
      />

      <div className="grid lg:grid-cols-3 gap-6 min-h-[560px]">
        <div className="lg:col-span-2 compass-card-elevated flex flex-col min-h-[560px] relative overflow-hidden">
          <div className="px-5 py-3 border-b border-border flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-bucees-red" style={{ animation: "live-pulse 2s infinite" }} />
              <span className="text-sm font-semibold">Store Manager AI</span>
            </div>
            <span className="text-[10px] font-semibold uppercase tracking-wider text-text-tertiary">
              Cisco AI Defense · Active
            </span>
          </div>

          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            <AnimatePresence mode="wait">
              {messages.length === 0 && !typing ? (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center justify-center h-full text-center py-8"
                >
                  <motion.div
                    className="relative mb-2"
                    animate={{ y: [0, -8, 0] }}
                    transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <div className="absolute left-1/2 -translate-x-1/2 bottom-1 w-[55%] h-3 rounded-[100%] bg-black/20 blur-md" />
                    <BeaverNPC waving={waving} size="md" />
                    <div className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 whitespace-nowrap px-2 py-0.5 rounded-md bg-bucees-red text-white text-[9px] font-bold uppercase tracking-wider shadow-md">
                      Beaver Buc-ee
                    </div>
                  </motion.div>
                  <h3 className="text-xl font-semibold mb-2 mt-4">{config.emptyTitle}</h3>
                  <p className="text-text-secondary text-sm max-w-md">{config.emptyDesc}</p>
                </motion.div>
              ) : (
                <motion.div key="thread" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
                  {messages.map((msg, i) => (
                    <motion.div
                      key={`msg-${i}`}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={msg.role === "user" ? "flex justify-end" : ""}
                    >
                      <div
                        className={cn(
                          "max-w-[85%] rounded-2xl px-5 py-3 text-sm leading-relaxed",
                          msg.role === "user" ? "bg-bucees-red text-white rounded-br-md" : "compass-card"
                        )}
                      >
                        {msg.text}
                        {msg.action && (
                          <div className="mt-3 pt-3 border-t border-border space-y-2">
                            <p className="text-xs font-semibold text-bucees-red">Recommended Action</p>
                            <p className="text-xs text-text-secondary">{msg.action}</p>
                            <button
                              type="button"
                              onClick={() => {
                                const lower = msg.action!.toLowerCase();
                                if (lower.includes("staff")) router.push("/staffing");
                                else if (
                                  lower.includes("kolache") ||
                                  lower.includes("food") ||
                                  lower.includes("production")
                                )
                                  router.push("/food");
                                else if (
                                  lower.includes("holiday") ||
                                  lower.includes("inventory") ||
                                  lower.includes("staging")
                                )
                                  router.push("/inventory");
                                else if (lower.includes("game") || lower.includes("fuel")) router.push("/operations");
                                else router.push("/dashboard");
                              }}
                              className="text-xs h-8 px-3 rounded-lg bg-bucees-red text-white font-medium hover:bg-bucees-red-dark"
                            >
                              Apply action
                            </button>
                          </div>
                        )}
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>

            {typing && (
              <div className="flex gap-1.5 p-4">
                {[0, 1, 2].map((i) => (
                  <motion.span
                    key={i}
                    className="w-2 h-2 rounded-full bg-bucees-red"
                    animate={{ opacity: [0.3, 1, 0.3] }}
                    transition={{ repeat: Infinity, duration: 1, delay: i * 0.2 }}
                  />
                ))}
              </div>
            )}
          </div>

          {messages.length > 0 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="absolute right-3 bottom-[76px] pointer-events-none z-10 scale-[0.55] sm:scale-[0.62] origin-bottom-right"
            >
              <BeaverNPC waving={waving || typing} size="sm" />
            </motion.div>
          )}

          <div className="p-4 border-t border-border">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend(query);
              }}
              className="flex gap-3"
            >
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={config.placeholder}
                className="flex-1 h-11 px-4 rounded-xl bg-surface-elevated border border-border text-sm focus:outline-none focus:border-bucees-red/40"
              />
              <button type="submit" className="btn-primary h-11 px-6">
                Send
              </button>
            </form>
          </div>
        </div>

        <div className="space-y-4">
          <div className="compass-card p-5">
            <h4 className="font-semibold text-sm mb-1">Suggested prompts</h4>
            <p className="text-[11px] text-text-tertiary mb-3">Tap to ask</p>
            <div className="space-y-2">
              {config.suggestions.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => handleSend(s)}
                  className="w-full text-left text-xs p-3 rounded-xl border border-border hover:border-bucees-red/30 hover:bg-bucees-red-dim transition-colors"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="compass-card p-5">
            <h4 className="font-semibold text-sm mb-3">AI Status</h4>
            <div className="space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-text-secondary">Mode</span>
                <span className="font-medium text-bucees-red">Store Manager AI</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-secondary">Model</span>
                <span>Beaver-Ops v3.2</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-secondary">Confidence</span>
                <span className="text-success">94%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-secondary">Cisco AI Defense</span>
                <span className="text-success">Active</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-secondary">Latency</span>
                <span>142ms</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
