"use client";

const AudioCtx = typeof window !== "undefined" ? window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext : null;

let ctx: AudioContext | null = null;

function getCtx(): AudioContext | null {
  if (!AudioCtx) return null;
  if (!ctx) ctx = new AudioCtx();
  return ctx;
}

function playTone(freq: number, duration: number, type: OscillatorType = "sine", volume = 0.15) {
  const c = getCtx();
  if (!c) return;
  const osc = c.createOscillator();
  const gain = c.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, c.currentTime);
  gain.gain.setValueAtTime(volume, c.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, c.currentTime + duration);
  osc.connect(gain);
  gain.connect(c.destination);
  osc.start(c.currentTime);
  osc.stop(c.currentTime + duration);
}

export function playKaChing() {
  const c = getCtx();
  if (!c) return;
  playTone(1200, 0.1, "sine", 0.12);
  setTimeout(() => playTone(1600, 0.15, "sine", 0.1), 80);
  setTimeout(() => playTone(2000, 0.2, "sine", 0.08), 160);
}

export function playAlert() {
  playTone(880, 0.15, "triangle", 0.1);
  setTimeout(() => playTone(660, 0.2, "triangle", 0.08), 120);
}

export function playSubsidyActivated() {
  const c = getCtx();
  if (!c) return;
  playTone(523, 0.12, "sine", 0.1);
  setTimeout(() => playTone(659, 0.12, "sine", 0.1), 100);
  setTimeout(() => playTone(784, 0.2, "sine", 0.12), 200);
  setTimeout(() => playTone(1047, 0.3, "sine", 0.08), 320);
}

export function playTick() {
  playTone(1000, 0.05, "square", 0.04);
}
