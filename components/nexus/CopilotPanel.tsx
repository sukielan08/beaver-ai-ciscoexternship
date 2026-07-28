"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useNexusStore } from "@/lib/nexus-store";
import { COPILOT_RESPONSES } from "@/lib/nexus-data";
import { toast } from "@/components/nexus/Toast";

const SUGGESTIONS = [
  "Why is food waste increasing in Texas?",
  "Which locations need staffing increases?",
  "Predict revenue impact of a holiday weekend",
  "What should we prepare before tomorrow's football game?",
];

export function CopilotPanel() {
  const open = useNexusStore((s) => s.copilotOpen);
  const setOpen = useNexusStore((s) => s.setCopilotOpen);
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [messages, setMessages] = useState<{ role: "user" | "ai"; text: string; action?: string }[]>([]);
  const [typing, setTyping] = useState(false);

  function handleSend(text: string) {
    if (!text.trim()) return;
    setMessages((m) => [...m, { role: "user", text }]);
    setQuery("");
    setTyping(true);

    setTimeout(() => {
      const lower = text.toLowerCase();
      let key = "staffing";
      if (lower.includes("waste") || lower.includes("texas")) key = "waste texas";
      else if (lower.includes("holiday") || lower.includes("revenue")) key = "holiday revenue";
      else if (lower.includes("football") || lower.includes("game")) key = "football";

      const response = COPILOT_RESPONSES[key];
      setMessages((m) => [...m, { role: "ai", text: response.text, action: response.action }]);
      setTyping(false);
    }, 1800);
  }

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/40 z-[60]"
            onClick={() => setOpen(false)}
          />
          <motion.div
            initial={{ x: 400, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 400, opacity: 0 }}
            transition={{ type: "spring", damping: 28, stiffness: 300 }}
            className="fixed right-0 top-0 bottom-0 w-full max-w-md z-[70] glass border-l border-border flex flex-col"
          >
            <div className="p-5 border-b border-border">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold">Buc-ee's AI</h3>
                  <p className="text-xs text-text-secondary mt-0.5">Guided AI · Cisco AI Defense policy layer</p>
                </div>
                <button onClick={() => setOpen(false)} className="text-text-tertiary hover:text-text-primary p-1">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M18 6L6 18M6 6l12 12"/></svg>
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {messages.length === 0 && (
                <div className="space-y-2">
                  <p className="text-sm text-text-secondary mb-4">Ask anything about operations, staffing, or forecasts.</p>
                  {SUGGESTIONS.map((s) => (
                    <button
                      key={s}
                      onClick={() => handleSend(s)}
                      className="w-full text-left text-sm p-3 rounded-xl border border-border hover:border-bucees-red/30 hover:bg-bucees-red-dim transition-colors"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              )}
              {messages.map((msg, i) => (
                <div key={i} className={msg.role === "user" ? "flex justify-end" : ""}>
                  <div className={msg.role === "user"
                    ? "bg-bucees-red-dim border border-bucees-red/20 rounded-2xl rounded-br-md px-4 py-2.5 text-sm max-w-[85%]"
                    : "compass-card p-4 text-sm max-w-[95%]"
                  }>
                    {msg.text}
                    {msg.action && (
                      <div className="mt-3 pt-3 border-t border-border space-y-2">
                        <span className="text-[11px] text-bucees-red font-medium">Recommended action:</span>
                        <p className="text-xs text-text-secondary">{msg.action}</p>
                        <button
                          type="button"
                          onClick={() => {
                            const lower = msg.action!.toLowerCase();
                            toast("Action queued");
                            setOpen(false);
                            if (lower.includes("staff")) router.push("/staffing");
                            else if (lower.includes("kolache") || lower.includes("food") || lower.includes("production")) router.push("/food");
                            else if (lower.includes("holiday") || lower.includes("inventory") || lower.includes("staging")) router.push("/inventory");
                            else if (lower.includes("game") || lower.includes("fuel")) router.push("/operations");
                            else router.push("/dashboard");
                          }}
                          className="text-xs h-8 px-3 rounded-lg bg-bucees-red text-white font-medium"
                        >
                          Apply action
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              ))}
              {typing && (
                <div className="flex gap-1 p-4">
                  {[0, 1, 2].map((i) => (
                    <motion.span key={i} className="w-2 h-2 rounded-full bg-bucees-red" animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1, delay: i * 0.2 }} />
                  ))}
                </div>
              )}
            </div>

            <div className="p-4 border-t border-border">
              <form onSubmit={(e) => { e.preventDefault(); handleSend(query); }} className="flex gap-2">
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Ask Buc-ee's AI..."
                  className="flex-1 h-10 px-4 rounded-xl bg-surface-elevated border border-border text-sm focus:outline-none focus:border-bucees-red/40"
                />
                <button type="submit" className="btn-primary h-10 px-4 text-sm">
                  Send
                </button>
              </form>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
