"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

type Phase = "spawn" | "hi" | "shrink" | "assistant";

const DIALOGUE = [
  "Hi! My name is Buc-ee — welcome to Buc-ee's!",
  "We're the best travel center on the highway — come on in!",
  "Fun fact: Buc-ee's has some of the cleanest restrooms in America!",
  "Did you know? Our beaver jerky and kolaches are legendary!",
  "Buc-ee's started in Texas and now we're coast to coast!",
  "Biggest gas stations, best food, friendliest beaver — that's us!",
  "Pro tip: try a brisket sandwich before you hit the road!",
  "We're open 24/7 — because road trips never sleep!",
];

const SPARKS = Array.from({ length: 12 }, (_, i) => ({
  id: i,
  angle: (i / 12) * Math.PI * 2,
  dist: 55 + (i % 4) * 16,
  delay: i * 0.05,
}));

/** Fully animated Buc-ee's beaver NPC (SVG) */
export function BeaverNPC({ waving, size = "lg" }: { waving: boolean; size?: "lg" | "md" | "sm" }) {
  const dim =
    size === "lg"
      ? "w-[300px] h-[390px] sm:w-[360px] sm:h-[470px]"
      : size === "md"
        ? "w-[180px] h-[234px] sm:w-[210px] sm:h-[274px]"
        : "w-[140px] h-[182px] sm:w-[160px] sm:h-[208px]";
  const uid = size;

  return (
    <svg
      viewBox="0 0 220 290"
      className={`${dim} drop-shadow-[0_22px_40px_rgba(0,0,0,0.38)] select-none relative z-10`}
      aria-hidden
    >
      <defs>
        <radialGradient id={`fur-${uid}`} cx="38%" cy="28%" r="72%">
          <stop offset="0%" stopColor="#C9956A" />
          <stop offset="45%" stopColor="#A06B3C" />
          <stop offset="100%" stopColor="#6B4224" />
        </radialGradient>
        <radialGradient id={`furDark-${uid}`} cx="50%" cy="40%" r="60%">
          <stop offset="0%" stopColor="#8B5A2B" />
          <stop offset="100%" stopColor="#5A3518" />
        </radialGradient>
        <radialGradient id={`muzzle-${uid}`} cx="45%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="70%" stopColor="#F4EBE3" />
          <stop offset="100%" stopColor="#E5D4C4" />
        </radialGradient>
        <radialGradient id={`hat-${uid}`} cx="35%" cy="25%" r="75%">
          <stop offset="0%" stopColor="#FF3B45" />
          <stop offset="55%" stopColor="#D41426" />
          <stop offset="100%" stopColor="#8E0E1A" />
        </radialGradient>
        <radialGradient id={`shirt-${uid}`} cx="40%" cy="15%" r="85%">
          <stop offset="0%" stopColor="#F03A45" />
          <stop offset="50%" stopColor="#D41426" />
          <stop offset="100%" stopColor="#9A101C" />
        </radialGradient>
        <radialGradient id={`paw-${uid}`} cx="40%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#FFF9F4" />
          <stop offset="100%" stopColor="#E8D5C4" />
        </radialGradient>
        <radialGradient id={`nose-${uid}`} cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#444" />
          <stop offset="40%" stopColor="#1A1A1A" />
          <stop offset="100%" stopColor="#000" />
        </radialGradient>
        <linearGradient id={`shine-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fff" stopOpacity="0.4" />
          <stop offset="45%" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
      </defs>

      <ellipse cx="82" cy="268" rx="22" ry="11" fill={`url(#fur-${uid})`} />
      <ellipse cx="138" cy="268" rx="22" ry="11" fill={`url(#fur-${uid})`} />
      <ellipse cx="82" cy="272" rx="16" ry="6" fill={`url(#paw-${uid})`} />
      <ellipse cx="138" cy="272" rx="16" ry="6" fill={`url(#paw-${uid})`} />

      <ellipse cx="82" cy="245" rx="20" ry="28" fill={`url(#fur-${uid})`} />
      <ellipse cx="138" cy="245" rx="20" ry="28" fill={`url(#fur-${uid})`} />

      <ellipse cx="110" cy="200" rx="58" ry="62" fill={`url(#fur-${uid})`} />
      <ellipse cx="110" cy="215" rx="32" ry="28" fill={`url(#muzzle-${uid})`} opacity="0.85" />

      <path
        d="M58 155 C70 142, 150 142, 162 155 L170 215 C150 232, 70 232, 50 215 Z"
        fill={`url(#shirt-${uid})`}
      />
      <path d="M58 155 C70 148, 90 152, 95 160 L72 168 Z" fill="#fff" opacity="0.12" />
      <ellipse cx="54" cy="168" rx="14" ry="10" fill={`url(#shirt-${uid})`} transform="rotate(-30 54 168)" />
      <ellipse cx="166" cy="168" rx="14" ry="10" fill={`url(#shirt-${uid})`} transform="rotate(30 166 168)" />

      <circle cx="110" cy="185" r="24" fill="#FFE14A" stroke="#1a1a1a" strokeWidth="2.2" />
      <image href="/logos/bucees-logo.png" x="90" y="165" width="40" height="40" preserveAspectRatio="xMidYMid meet" />

      <g>
        <ellipse cx="46" cy="190" rx="16" ry="34" fill={`url(#fur-${uid})`} transform="rotate(-18 46 190)" />
        <ellipse cx="34" cy="218" rx="15" ry="12" fill={`url(#paw-${uid})`} />
        <ellipse cx="28" cy="214" rx="5" ry="7" fill={`url(#paw-${uid})`} />
        <ellipse cx="36" cy="210" rx="5" ry="7" fill={`url(#paw-${uid})`} />
      </g>

      <motion.g
        style={{ transformOrigin: "168px 160px" }}
        animate={waving ? { rotate: [-20, 28, -12, 32, -20] } : { rotate: [-10, -5, -10] }}
        transition={
          waving
            ? { duration: 0.75, repeat: Infinity, ease: "easeInOut" }
            : { duration: 2.6, repeat: Infinity, ease: "easeInOut" }
        }
      >
        <ellipse cx="172" cy="155" rx="16" ry="36" fill={`url(#fur-${uid})`} />
        <ellipse cx="178" cy="120" rx="16" ry="13" fill={`url(#paw-${uid})`} />
        <ellipse cx="186" cy="112" rx="5.5" ry="8" fill={`url(#paw-${uid})`} />
        <ellipse cx="176" cy="108" rx="5.5" ry="8" fill={`url(#paw-${uid})`} />
        <ellipse cx="168" cy="112" rx="5" ry="7" fill={`url(#paw-${uid})`} />
      </motion.g>

      <ellipse cx="110" cy="138" rx="28" ry="16" fill={`url(#fur-${uid})`} />
      <ellipse cx="110" cy="88" rx="68" ry="64" fill={`url(#fur-${uid})`} />

      <ellipse cx="48" cy="70" rx="15" ry="18" fill={`url(#furDark-${uid})`} />
      <ellipse cx="48" cy="70" rx="7" ry="9" fill="#E8B090" />
      <ellipse cx="172" cy="70" rx="15" ry="18" fill={`url(#furDark-${uid})`} />
      <ellipse cx="172" cy="70" rx="7" ry="9" fill="#E8B090" />

      <ellipse cx="110" cy="102" rx="48" ry="42" fill={`url(#muzzle-${uid})`} />
      <path d="M62 78 Q110 68 158 78" fill="none" stroke={`url(#fur-${uid})`} strokeWidth="14" strokeLinecap="round" opacity="0.35" />

      <g>
        <path
          d="M52 58 Q60 22, 110 18 Q160 22, 168 58 Q140 48, 110 48 Q80 48, 52 58 Z"
          fill={`url(#hat-${uid})`}
        />
        <ellipse cx="110" cy="58" rx="62" ry="16" fill={`url(#hat-${uid})`} />
        <ellipse cx="110" cy="55" rx="58" ry="8" fill="#fff" opacity="0.1" />
        <rect x="95" y="62" width="30" height="7" rx="2" fill="#8E0E1A" opacity="0.7" />
        <circle cx="100" cy="65.5" r="2" fill="#FFE14A" opacity="0.8" />
        <circle cx="120" cy="65.5" r="2" fill="#FFE14A" opacity="0.8" />
        <ellipse cx="110" cy="22" rx="7" ry="5" fill="#1a1a1a" />
        <ellipse cx="108" cy="21" rx="2.5" ry="1.5" fill="#555" />
      </g>

      <ellipse cx="86" cy="82" rx="20" ry="22" fill="#fff" />
      <ellipse cx="134" cy="82" rx="20" ry="22" fill="#fff" />
      <motion.g
        animate={waving ? { x: [0, 2.5, 0, -1, 0], y: [0, -1.5, 0] } : { x: 0, y: 0 }}
        transition={{ duration: 0.75, repeat: Infinity }}
      >
        <ellipse cx="90" cy="84" rx="10" ry="11" fill="#1a1a1a" />
        <ellipse cx="138" cy="84" rx="10" ry="11" fill="#1a1a1a" />
        <circle cx="94" cy="80" r="4" fill="#fff" />
        <circle cx="142" cy="80" r="4" fill="#fff" />
        <circle cx="87" cy="88" r="1.5" fill="#fff" opacity="0.5" />
        <circle cx="135" cy="88" r="1.5" fill="#fff" opacity="0.5" />
      </motion.g>

      <ellipse cx="110" cy="104" rx="11" ry="9" fill={`url(#nose-${uid})`} />
      <ellipse cx="106" cy="101" rx="3.5" ry="2.5" fill="#fff" opacity="0.35" />

      <path d="M92 118 Q110 128 128 118" fill="none" stroke="#C45A6A" strokeWidth="2.5" strokeLinecap="round" opacity="0.5" />
      <ellipse cx="110" cy="122" rx="8" ry="5" fill="#E87A8A" />
      <rect x="99" y="112" width="9" height="12" rx="2" fill="#fff" stroke="#E5E5E5" strokeWidth="0.8" />
      <rect x="110" y="112" width="9" height="12" rx="2" fill="#fff" stroke="#E5E5E5" strokeWidth="0.8" />
      <line x1="108.5" y1="113" x2="108.5" y2="122" stroke="#EEE" strokeWidth="0.8" />

      <ellipse cx="62" cy="105" rx="11" ry="7" fill="#F5A0A8" opacity="0.4" />
      <ellipse cx="158" cy="105" rx="11" ry="7" fill="#F5A0A8" opacity="0.4" />
      <ellipse cx="82" cy="60" rx="32" ry="24" fill={`url(#shine-${uid})`} />
    </svg>
  );
}

export function VirtualBeaverAssistant() {
  const [phase, setPhase] = useState<Phase>("spawn");
  const [hiText, setHiText] = useState("");
  const [lineIndex, setLineIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [minimized, setMinimized] = useState(false);
  const [waving, setWaving] = useState(true);

  const currentLine = DIALOGUE[lineIndex];

  useEffect(() => {
    const t1 = setTimeout(() => setPhase("hi"), 900);
    const t2 = setTimeout(() => setPhase("shrink"), 3600);
    const t3 = setTimeout(() => setPhase("assistant"), 4500);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, []);

  useEffect(() => {
    if (phase !== "hi") return;
    const message = "Hi!";
    // Intro bubble stays short; full intro is first dialogue line after shrink
    let i = 0;
    setHiText("");
    const typeTimer = setInterval(() => {
      i += 1;
      setHiText(message.slice(0, i));
      if (i >= message.length) clearInterval(typeTimer);
    }, 130);
    return () => clearInterval(typeTimer);
  }, [phase]);

  const advanceLine = useCallback(() => {
    setLineIndex((i) => (i + 1) % DIALOGUE.length);
    setDisplayText("");
    setWaving(true);
  }, []);

  useEffect(() => {
    if (phase !== "assistant") return;
    const waveTimer = setTimeout(() => setWaving(false), 2400);
    return () => clearTimeout(waveTimer);
  }, [lineIndex, phase]);

  useEffect(() => {
    if (phase !== "assistant" || minimized) return;
    let i = 0;
    setDisplayText("");
    const interval = setInterval(() => {
      i += 1;
      setDisplayText(currentLine.slice(0, i));
      if (i >= currentLine.length) clearInterval(interval);
    }, 28);
    return () => clearInterval(interval);
  }, [currentLine, phase, minimized]);

  useEffect(() => {
    if (phase !== "assistant" || minimized) return;
    const timer = setInterval(advanceLine, 7000);
    return () => clearInterval(timer);
  }, [phase, minimized, advanceLine, lineIndex]);

  const isBig = phase === "spawn" || phase === "hi" || phase === "shrink";
  const isWaving = phase === "hi" || phase === "spawn" || (phase === "assistant" && waving);

  if (minimized) {
    return (
      <motion.button
        type="button"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setMinimized(false)}
        className="fixed right-4 bottom-5 z-40"
        aria-label="Open AI Assistant"
      >
        <div className="absolute inset-x-2 bottom-0 h-3 rounded-[100%] bg-bucees-red/25 blur-md" />
        <BeaverNPC waving={false} size="sm" />
        <span className="absolute top-2 right-0 w-5 h-5 rounded-full bg-bucees-red text-white text-[11px] font-bold flex items-center justify-center animate-bounce">
          !
        </span>
      </motion.button>
    );
  }

  return (
    <div className="fixed inset-0 z-40 pointer-events-none" style={{ perspective: "1400px" }}>
      <AnimatePresence>
        {isBig && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-gradient-to-t from-bucees-red/[0.07] via-transparent to-transparent"
          />
        )}
      </AnimatePresence>

      <div className="absolute right-0 bottom-0 w-full max-w-[520px] h-[640px] sm:h-[720px] ml-auto">
        {/* Pokemon GO AR ring */}
        <motion.div
          className="absolute right-[70px] sm:right-[95px] bottom-3 w-[220px] sm:w-[260px] h-[60px] sm:h-[72px]"
          style={{ rotateX: 70, transformStyle: "preserve-3d" }}
          initial={{ scale: 0, opacity: 0 }}
          animate={{
            scale: isBig ? 1 : 0.4,
            opacity: phase === "assistant" ? 0.45 : 1,
            x: phase === "assistant" ? 30 : 0,
          }}
          transition={{ type: "spring", stiffness: 150, damping: 16 }}
        >
          <div className="absolute inset-0 rounded-[100%] border-[3px] border-bucees-red/80 bg-bucees-red/20 shadow-[0_0_50px_rgba(212,20,38,0.5)] npc-ar-ring" />
          <div className="absolute inset-[12px] rounded-[100%] border-2 border-bucees-yellow/90 bg-bucees-yellow/25" />
          <motion.div
            className="absolute inset-0 rounded-[100%] border-2 border-white/60"
            animate={{ scale: [1, 1.4, 1], opacity: [0.8, 0, 0.8] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeOut" }}
          />
        </motion.div>

        {/* Spawn sparkles */}
        <AnimatePresence>
          {(phase === "spawn" || phase === "hi") && (
            <div className="absolute right-[70px] sm:right-[95px] bottom-[90px] w-0 h-0">
              {SPARKS.map((s) => (
                <motion.span
                  key={s.id}
                  initial={{ opacity: 0, scale: 0, x: 0, y: 0 }}
                  animate={{
                    opacity: [0, 1, 0],
                    scale: [0.3, 1.3, 0],
                    x: Math.cos(s.angle) * s.dist,
                    y: Math.sin(s.angle) * s.dist * 0.55 - 50,
                  }}
                  transition={{ duration: 1.5, delay: 0.25 + s.delay, ease: "easeOut" }}
                  className="absolute w-2.5 h-2.5 rounded-full bg-bucees-yellow shadow-[0_0_12px_#FFE08A]"
                />
              ))}
            </div>
          )}
        </AnimatePresence>

        {/* Hi bubble */}
        <AnimatePresence>
          {(phase === "hi" || phase === "shrink") && (
            <motion.div
              initial={{ opacity: 0, scale: 0.3, y: 40 }}
              animate={{
                opacity: phase === "shrink" ? 0 : 1,
                scale: phase === "shrink" ? 0.5 : 1,
                y: phase === "shrink" ? 24 : 0,
              }}
              exit={{ opacity: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 16 }}
              className="absolute right-[36px] sm:right-[60px] bottom-[460px] sm:bottom-[530px] z-20"
            >
              <div className="px-6 py-3.5 rounded-3xl rounded-br-md border-2 border-bucees-red/20 bg-white shadow-2xl shadow-bucees-red/25">
                <p className="text-3xl sm:text-4xl font-black text-bucees-red tracking-tight text-center min-w-[4rem]">
                  {hiText}
                  <motion.span
                    className="inline-block w-1 h-8 bg-bucees-red ml-1 align-middle"
                    animate={{ opacity: [1, 0] }}
                    transition={{ duration: 0.4, repeat: Infinity }}
                  />
                </p>
              </div>
              <div className="absolute -bottom-2 right-12 w-4 h-4 bg-white border-r-2 border-b-2 border-bucees-red/20 rotate-45" />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Character */}
        <motion.div
          className="absolute right-2 sm:right-6 bottom-4 pointer-events-auto z-20"
          style={{ transformStyle: "preserve-3d", transformOrigin: "50% 100%" }}
          initial={{ opacity: 0, scale: 0.2, y: 80 }}
          animate={
            phase === "spawn"
              ? { opacity: 1, scale: 1.12, y: 0 }
              : phase === "hi"
                ? { opacity: 1, scale: 1.2, y: [0, -12, 0] }
                : phase === "shrink"
                  ? { opacity: 1, scale: 0.58, y: 10, x: 8 }
                  : { opacity: 1, scale: 0.52, y: 14, x: 10 }
          }
          transition={
            phase === "hi"
              ? { y: { duration: 0.95, repeat: Infinity, ease: "easeInOut" } }
              : phase === "shrink"
                ? { duration: 0.9, ease: [0.22, 1, 0.36, 1] }
                : { type: "spring", stiffness: 110, damping: 14, mass: 1 }
          }
        >
          <motion.div
            className="absolute left-1/2 -translate-x-1/2 bottom-1 w-[60%] h-4 rounded-[100%] bg-black/30 blur-md"
            animate={{ scaleX: [1, 0.88, 1], opacity: [0.35, 0.55, 0.35] }}
            transition={{ duration: 0.9, repeat: Infinity }}
          />
          <BeaverNPC waving={isWaving} size="lg" />
          {phase === "assistant" && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="absolute -bottom-1 left-1/2 -translate-x-1/2 whitespace-nowrap px-2.5 py-0.5 rounded-md bg-bucees-red text-white text-[9px] font-bold uppercase tracking-wider shadow-md"
            >
              Beaver Buc-ee
            </motion.div>
          )}
        </motion.div>

        {/* Assistant chat after shrink */}
        <AnimatePresence>
          {phase === "assistant" && (
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200, damping: 20 }}
              className="absolute right-3 sm:right-5 bottom-[230px] sm:bottom-[255px] w-[min(calc(100vw-1.5rem),280px)] pointer-events-auto flex flex-col items-end gap-2"
            >
              <motion.button
                type="button"
                onClick={advanceLine}
                whileHover={{ scale: 1.02 }}
                className="relative w-full text-left group"
                aria-label="Next message from AI Assistant"
              >
                <div className="rounded-2xl rounded-br-md border-2 border-bucees-red/25 bg-surface shadow-2xl shadow-bucees-red/10 p-3.5 pr-9 npc-speech-glow">
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="text-[9px] font-bold uppercase tracking-[0.18em] text-bucees-red">
                      AI Assistant
                    </span>
                    <span className="flex gap-0.5">
                      {[0, 1, 2].map((d) => (
                        <motion.span
                          key={d}
                          className="w-1 h-1 rounded-full bg-bucees-red/60"
                          animate={{ opacity: [0.3, 1, 0.3] }}
                          transition={{ duration: 1.2, repeat: Infinity, delay: d * 0.2 }}
                        />
                      ))}
                    </span>
                  </div>
                  <p className="text-sm font-medium text-text-primary leading-relaxed min-h-[2.5rem]">
                    {displayText}
                    <motion.span
                      className="inline-block w-0.5 h-4 bg-bucees-red ml-0.5 align-middle"
                      animate={{ opacity: [1, 0] }}
                      transition={{ duration: 0.5, repeat: Infinity }}
                    />
                  </p>
                  <p className="text-[10px] text-text-tertiary mt-1.5 group-hover:text-bucees-red transition-colors">
                    Tap for next tip →
                  </p>
                </div>
                <div className="absolute -bottom-2 right-10 w-3.5 h-3.5 bg-surface border-r-2 border-b-2 border-bucees-red/25 rotate-45" />
              </motion.button>
              <button
                type="button"
                onClick={() => setMinimized(true)}
                className="pointer-events-auto self-end mr-1 w-8 h-8 rounded-lg border border-border bg-surface-elevated text-text-tertiary hover:text-text-primary text-sm flex items-center justify-center shadow-sm"
                aria-label="Minimize assistant"
              >
                −
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
