"use client";

import { useEffect, useState, useCallback } from "react";
import { useRouter, usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useNexusStore } from "@/lib/nexus-store";

const TOUR_STEPS = [
  { path: "/dashboard", title: "AI Operations Pulse", desc: "Live network KPIs and the Live Feed — your command center." },
  { path: "/operations", title: "Predictive Operations", desc: "24-hour demand forecasting across food, fuel, and traffic." },
  { path: "/food", title: "Fresh Food Intelligence", desc: "Control kitchen stock — Boost and Reduce update live inventory." },
  { path: "/security", title: "Cisco Security Center", desc: "AI Defense, Hypershield, and Transaction Trust Engine." },
  { path: "/command-center", title: "Buc-ee's AI", desc: "Store Manager operations intelligence." },
  { path: "/customer-dashboard", title: "Customer Dashboard", desc: "In-store guest concierge tablet experience." },
  { path: "/simulations", title: "Simulation Center", desc: "Monte Carlo scenario testing for holidays, heatwaves, and events." },
  { path: "/locations/loc-001", title: "Location Overview", desc: "Live floor and guest metrics for New Braunfels." },
];

export function PresentationMode() {
  const router = useRouter();
  const pathname = usePathname();
  const { presentationMode, setPresentationMode } = useNexusStore();
  const [step, setStep] = useState(0);
  const [autoPlay, setAutoPlay] = useState(false);

  const current = TOUR_STEPS[step];

  const goToStep = useCallback((idx: number) => {
    const s = TOUR_STEPS[idx];
    if (s) {
      setStep(idx);
      router.push(s.path);
    }
  }, [router]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.ctrlKey && e.shiftKey && e.key === "P") {
        e.preventDefault();
        setPresentationMode(!presentationMode);
        if (!presentationMode) {
          setStep(0);
          router.push(TOUR_STEPS[0].path);
        }
      }
      if (!presentationMode) return;
      if (e.key === "ArrowRight" || e.key === " ") {
        e.preventDefault();
        goToStep(Math.min(step + 1, TOUR_STEPS.length - 1));
      }
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        goToStep(Math.max(step - 1, 0));
      }
      if (e.key === "Escape") setPresentationMode(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [presentationMode, step, setPresentationMode, goToStep, router]);

  useEffect(() => {
    if (!presentationMode || !autoPlay) return;
    const timer = setInterval(() => {
      setStep((s) => {
        const next = s + 1;
        if (next >= TOUR_STEPS.length) {
          setAutoPlay(false);
          return s;
        }
        router.push(TOUR_STEPS[next].path);
        return next;
      });
    }, 8000);
    return () => clearInterval(timer);
  }, [presentationMode, autoPlay, router]);

  useEffect(() => {
    const idx = TOUR_STEPS.findIndex((s) => pathname === s.path || pathname.startsWith(s.path));
    if (idx >= 0 && presentationMode) setStep(idx);
  }, [pathname, presentationMode]);

  return (
    <AnimatePresence>
      {presentationMode && current && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[80] w-[calc(100%-2rem)] max-w-lg"
        >
          <div className="glass rounded-2xl border border-bucees-red/30 p-5 shadow-2xl">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] font-bold uppercase tracking-widest text-bucees-red">
                Presentation Mode · {step + 1}/{TOUR_STEPS.length}
              </span>
              <button onClick={() => setPresentationMode(false)} className="text-text-tertiary hover:text-text-primary text-xs">
                Esc to exit
              </button>
            </div>
            <h4 className="font-semibold text-[15px]">{current.title}</h4>
            <p className="text-sm text-text-secondary mt-1 leading-relaxed">{current.desc}</p>
            <div className="flex items-center gap-2 mt-4">
              <button
                onClick={() => goToStep(step - 1)}
                disabled={step === 0}
                className="btn-secondary h-8 px-3 text-xs disabled:opacity-40"
              >
                ← Prev
              </button>
              <button
                onClick={() => goToStep(step + 1)}
                disabled={step === TOUR_STEPS.length - 1}
                className="btn-primary h-8 px-3 text-xs disabled:opacity-40"
              >
                Next →
              </button>
              <button
                onClick={() => setAutoPlay(!autoPlay)}
                className="ml-auto text-xs text-bucees-red font-medium"
              >
                {autoPlay ? "Pause tour" : "Auto-play"}
              </button>
            </div>
            <div className="flex gap-1 mt-3">
              {TOUR_STEPS.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  aria-label={`Go to step ${i + 1}`}
                  onClick={() => goToStep(i)}
                  className={`h-1 flex-1 rounded-full transition-colors ${i <= step ? "bg-bucees-red" : "bg-surface-hover hover:bg-bucees-red/40"}`}
                />
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
