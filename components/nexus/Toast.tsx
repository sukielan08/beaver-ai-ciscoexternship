"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

type ToastItem = { id: number; message: string; tone?: "success" | "info" | "warning" };

let toastId = 0;
const listeners = new Set<(items: ToastItem[]) => void>();
let queue: ToastItem[] = [];

function emit() {
  listeners.forEach((l) => l([...queue]));
}

export function toast(message: string, tone: ToastItem["tone"] = "success") {
  const id = ++toastId;
  queue = [...queue, { id, message, tone }].slice(-4);
  emit();
  setTimeout(() => {
    queue = queue.filter((t) => t.id !== id);
    emit();
  }, 3200);
}

export function downloadTextFile(filename: string, content: string, mime = "text/plain") {
  const blob = new Blob([content], { type: mime });
  downloadBlobFile(filename, blob);
}

export function downloadBlobFile(filename: string, blob: Blob) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

export function ToastHost() {
  const [items, setItems] = useState<ToastItem[]>([]);

  useEffect(() => {
    listeners.add(setItems);
    return () => {
      listeners.delete(setItems);
    };
  }, []);

  return (
    <div className="fixed bottom-6 right-6 z-[100] flex flex-col gap-2 pointer-events-none">
      <AnimatePresence>
        {items.map((t) => (
          <motion.div
            key={t.id}
            initial={{ opacity: 0, y: 12, x: 8 }}
            animate={{ opacity: 1, y: 0, x: 0 }}
            exit={{ opacity: 0, y: 8 }}
            className={`pointer-events-auto min-w-[240px] max-w-sm rounded-xl border px-4 py-3 text-sm shadow-xl backdrop-blur-md ${
              t.tone === "warning"
                ? "bg-warning-dim border-warning/30 text-warning"
                : t.tone === "info"
                  ? "bg-surface border-border text-text-primary"
                  : "bg-success-dim border-success/30 text-success"
            }`}
          >
            {t.message}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
