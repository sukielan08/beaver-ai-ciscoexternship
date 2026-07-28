import { Suspense } from "react";
import LoginPage from "./LoginPageClient";

export default function LoginRoute() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center gradient-hero">
          <p className="text-sm text-text-secondary">Loading secure sign-in…</p>
        </div>
      }
    >
      <LoginPage />
    </Suspense>
  );
}
