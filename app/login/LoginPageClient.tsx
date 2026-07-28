"use client";

import { useMemo, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useNexusStore } from "@/lib/nexus-store";
import { BucEesLogo, CiscoBadge } from "@/components/nexus/BucEesLogo";
import { cn } from "@/lib/utils";

type Step = "credentials" | "otp";

function safeNext(path: string | null) {
  if (!path || !path.startsWith("/") || path.startsWith("//")) return "/dashboard";
  return path;
}

export default function LoginPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextPath = useMemo(() => safeNext(searchParams.get("next")), [searchParams]);
  const setRole = useNexusStore((s) => s.setRole);
  const [step, setStep] = useState<Step>("credentials");
  const [role, setLocalRole] = useState<"corporate" | "manager">("corporate");
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [resendIn, setResendIn] = useState(0);
  const otpRefs = useRef<(HTMLInputElement | null)[]>([]);

  function applyOtpCode(raw: string, focusIndex?: number) {
    const code = raw.replace(/\D/g, "").slice(0, 6);
    setOtp(code);
    const idx = focusIndex ?? Math.min(Math.max(code.length - 1, 0), 5);
    requestAnimationFrame(() => otpRefs.current[idx]?.focus());
  }

  function handleOtpPaste(e: React.ClipboardEvent) {
    e.preventDefault();
    const pasted = e.clipboardData.getData("text");
    if (pasted.replace(/\D/g, "")) applyOtpCode(pasted);
  }

  async function sendOTP() {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/auth/send-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, role }),
      });
      if (!res.ok) throw new Error("Failed to send code");
      setStep("otp");
      setResendIn(30);
      const timer = setInterval(() => {
        setResendIn((s) => {
          if (s <= 1) {
            clearInterval(timer);
            return 0;
          }
          return s - 1;
        });
      }, 1000);
    } catch {
      setError("Could not send verification code. Continue without email if email is unavailable.");
    } finally {
      setLoading(false);
    }
  }

  async function enterDemo() {
    setLoading(true);
    setError("");
    setRole(role);
    try {
      const res = await fetch("/api/auth/demo-login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email || "demo@bucees.com", role }),
      });
      if (!res.ok) throw new Error("Sign-in failed");
      router.push(nextPath);
    } catch {
      setError("Could not start session. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  async function verifyOTP(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    setRole(role);
    try {
      const res = await fetch("/api/auth/verify-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, code: otp }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Invalid code");
      if (data.role) setRole(data.role);
      router.push(nextPath);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Verification failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 gradient-hero relative">
      <div className="absolute inset-0 grid-pattern opacity-30" />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative w-full max-w-[420px]"
      >
        <div className="compass-card-elevated p-8 border-bucees-red/10">
          <div className="flex flex-col items-center mb-8">
            <BucEesLogo size="md" />
            <CiscoBadge className="mt-3" />
            <p className="text-sm text-text-secondary mt-4">Secure enterprise sign-in</p>
            <p className="text-[11px] text-text-tertiary mt-1">Access secured by Cisco AI Defense</p>
          </div>

          <AnimatePresence mode="wait">
            {step === "credentials" ? (
              <motion.form
                key="creds"
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 12 }}
                onSubmit={(e) => {
                  e.preventDefault();
                  sendOTP();
                }}
                className="space-y-5"
              >
                <div>
                  <label className="text-xs font-medium text-text-secondary mb-1.5 block">Work Email</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@bucees.com"
                    required
                    className="input-field"
                    aria-invalid={Boolean(error)}
                  />
                </div>

                <div>
                  <label className="text-xs font-medium text-text-secondary mb-1.5 block">Portal Access</label>
                  <div className="grid grid-cols-2 gap-2">
                    {(
                      [
                        { id: "corporate" as const, label: "Corporate Ops", sub: "All locations" },
                        { id: "manager" as const, label: "Center Manager", sub: "Single site" },
                      ] as const
                    ).map((r) => (
                      <button
                        key={r.id}
                        type="button"
                        onClick={() => setLocalRole(r.id)}
                        className={cn(
                          "p-3 rounded-xl border text-left transition-all",
                          role === r.id
                            ? "border-bucees-red/40 bg-bucees-red-dim ring-1 ring-bucees-red/20"
                            : "border-border hover:border-border-light"
                        )}
                      >
                        <p className={cn("text-sm font-medium", role === r.id && "text-bucees-red")}>{r.label}</p>
                        <p className="text-[10px] text-text-tertiary mt-0.5">{r.sub}</p>
                      </button>
                    ))}
                  </div>
                </div>

                {error && (
                  <p className="text-xs text-danger" role="alert" aria-live="polite">
                    {error}
                  </p>
                )}

                <button type="submit" disabled={loading} className="btn-primary w-full h-11 disabled:opacity-50">
                  {loading ? "Sending code..." : "Send Verification Code"}
                </button>

                <button
                  type="button"
                  onClick={enterDemo}
                  disabled={loading}
                  className="btn-secondary w-full h-11 disabled:opacity-50 text-sm"
                >
                  Continue without email
                </button>
              </motion.form>
            ) : (
              <motion.form
                key="otp"
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -12 }}
                onSubmit={verifyOTP}
                className="space-y-5"
              >
                <div className="text-center">
                  <p className="text-sm text-text-secondary">Code sent to</p>
                  <p className="font-medium text-sm mt-0.5">{email}</p>
                </div>

                <div>
                  <label className="text-xs font-medium text-text-secondary mb-1.5 block">6-Digit Code</label>
                  <div className="flex justify-center gap-2" onPaste={handleOtpPaste}>
                    {Array.from({ length: 6 }).map((_, i) => (
                      <input
                        key={i}
                        ref={(el) => {
                          otpRefs.current[i] = el;
                        }}
                        type="text"
                        inputMode="numeric"
                        autoComplete={i === 0 ? "one-time-code" : "off"}
                        maxLength={6}
                        value={otp[i] ?? ""}
                        onChange={(e) => {
                          const raw = e.target.value.replace(/\D/g, "");
                          if (raw.length > 1) {
                            applyOtpCode(raw);
                            return;
                          }
                          const digit = raw.slice(-1);
                          const chars = otp.padEnd(6, " ").split("");
                          chars[i] = digit || " ";
                          const next = chars.join("").replace(/ /g, "").slice(0, 6);
                          setOtp(next);
                          if (digit && otpRefs.current[i + 1]) {
                            otpRefs.current[i + 1]?.focus();
                          }
                        }}
                        onKeyDown={(e) => {
                          if (e.key === "Backspace" && !otp[i] && otpRefs.current[i - 1]) {
                            otpRefs.current[i - 1]?.focus();
                          }
                        }}
                        onPaste={handleOtpPaste}
                        className="w-10 h-12 text-center text-lg font-mono rounded-xl border border-border bg-surface focus:border-bucees-red focus:outline-none"
                        aria-label={`Digit ${i + 1}`}
                      />
                    ))}
                  </div>
                  <p className="text-[10px] text-text-tertiary text-center mt-2">
                    Paste the full code from your email
                  </p>
                </div>

                {error && (
                  <p className="text-xs text-danger text-center" role="alert" aria-live="polite">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={loading || otp.length < 6}
                  className="btn-primary w-full h-11 disabled:opacity-50"
                >
                  {loading ? "Verifying..." : "Verify & Enter"}
                </button>

                <div className="flex flex-col gap-2">
                  <button
                    type="button"
                    disabled={resendIn > 0 || loading}
                    onClick={sendOTP}
                    className="w-full text-xs text-text-tertiary hover:text-bucees-red transition-colors disabled:opacity-50"
                  >
                    {resendIn > 0 ? `Resend code in ${resendIn}s` : "Resend code"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setStep("credentials")}
                    className="w-full text-xs text-text-tertiary hover:text-bucees-red transition-colors"
                  >
                    ← Use different email
                  </button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>

          <div className="mt-6 pt-6 border-t border-border">
            <p className="text-center text-[11px] text-text-tertiary">
              <Link href="/" className="text-bucees-red hover:underline">
                ← Back to home
              </Link>
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
