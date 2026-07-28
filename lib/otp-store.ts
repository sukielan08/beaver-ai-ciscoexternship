const OTP_EXPIRY_MS = 5 * 60 * 1000;

export type OTPRole = "corporate" | "manager";

interface OTPEntry {
  code: string;
  role: OTPRole;
  expiresAt: number;
  attempts: number;
}

const store = new Map<string, OTPEntry>();

export function generateOTP(): string {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

export function saveOTP(email: string, code: string, role: OTPRole) {
  store.set(email.toLowerCase(), {
    code,
    role,
    expiresAt: Date.now() + OTP_EXPIRY_MS,
    attempts: 0,
  });
}

export function verifyOTP(
  email: string,
  code: string
): { valid: true; role: OTPRole } | { valid: false; reason: string } {
  const key = email.toLowerCase();
  const entry = store.get(key);

  if (!entry) {
    return { valid: false, reason: "No OTP found. Please request a new code." };
  }

  if (Date.now() > entry.expiresAt) {
    store.delete(key);
    return { valid: false, reason: "OTP expired. Please request a new code." };
  }

  if (entry.attempts >= 5) {
    store.delete(key);
    return { valid: false, reason: "Too many attempts. Please request a new code." };
  }

  entry.attempts++;

  if (entry.code !== code) {
    return { valid: false, reason: "Invalid code. Please try again." };
  }

  const role = entry.role;
  store.delete(key);
  return { valid: true, role };
}
