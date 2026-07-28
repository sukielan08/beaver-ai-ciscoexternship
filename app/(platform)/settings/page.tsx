"use client";

import { useRouter } from "next/navigation";
import { PageHeader } from "@/components/nexus/PageHeader";
import { useNexusStore, type NotificationPrefs } from "@/lib/nexus-store";
import { toast } from "@/components/nexus/Toast";
import { cn } from "@/lib/utils";

const NOTIF_OPTIONS: { key: keyof NotificationPrefs; label: string }[] = [
  { key: "aiRecommendations", label: "AI recommendation alerts" },
  { key: "securityThreats", label: "Security threat notifications" },
  { key: "demandSurges", label: "Demand surge warnings" },
  { key: "wasteRisks", label: "Waste risk alerts" },
];

export default function SettingsPage() {
  const router = useRouter();
  const {
    role,
    setRole,
    theme,
    setTheme,
    setPresentationMode,
    selectedLocationId,
    setSelectedLocation,
    notificationPrefs,
    setNotificationPref,
  } = useNexusStore();

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    document.cookie = "compass-session=; path=/; max-age=0";
    router.push("/");
  }

  function changeRole(next: "corporate" | "manager") {
    setRole(next);
    if (next === "manager") {
      setSelectedLocation(selectedLocationId || "loc-001");
      toast("Switched to Center Manager view — scoped to your site", "info");
      router.push(`/locations/${selectedLocationId || "loc-001"}`);
    } else {
      toast("Switched to Corporate Operations — network-wide view", "info");
      router.push("/dashboard");
    }
  }

  return (
    <div className="space-y-8">
      <PageHeader
        badge="Settings"
        title="Platform Configuration"
        subtitle="Manage your role, appearance, and notification preferences."
      />

      <div className="grid lg:grid-cols-2 gap-5 sm:gap-6">
        <div className="compass-card p-6">
          <h3 className="font-semibold mb-1">User Role</h3>
          <p className="text-xs text-text-secondary mb-4">Switch between corporate and manager views</p>
          <div className="grid grid-cols-2 gap-3">
            {([
              { id: "corporate" as const, label: "Corporate Ops", desc: "All locations" },
              { id: "manager" as const, label: "Center Manager", desc: "Single site" },
            ]).map((r) => (
              <button
                key={r.id}
                type="button"
                onClick={() => changeRole(r.id)}
                className={cn(
                  "p-4 rounded-xl border text-left transition-all",
                  role === r.id ? "border-bucees-red/40 bg-bucees-red-dim ring-1 ring-bucees-red/15" : "border-border hover:border-border-light hover:bg-surface-hover"
                )}
              >
                <p className={cn("font-medium text-sm", role === r.id && "text-bucees-red")}>{r.label}</p>
                <p className="text-[11px] text-text-tertiary mt-1">{r.desc}</p>
              </button>
            ))}
          </div>
        </div>

        <div className="compass-card p-6">
          <h3 className="font-semibold mb-1">Appearance</h3>
          <p className="text-xs text-text-secondary mb-4">Choose your preferred color scheme</p>
          <div className="grid grid-cols-2 gap-3">
            {(["dark", "light"] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTheme(t)}
                className={cn(
                  "p-4 rounded-xl border text-left transition-all capitalize",
                  theme === t ? "border-bucees-red/40 bg-bucees-red-dim" : "border-border hover:border-border-light hover:bg-surface-hover"
                )}
              >
                <p className="font-medium text-sm">{t} Mode</p>
                <p className="text-[11px] text-text-tertiary mt-1">{t === "dark" ? "Easy on eyes" : "Default · presentations"}</p>
              </button>
            ))}
          </div>
        </div>

        <div className="compass-card p-6">
          <h3 className="font-semibold mb-1">Presentation Mode</h3>
          <p className="text-xs text-text-secondary mb-4">Guided walkthrough for executive presentations</p>
          <button
            type="button"
            onClick={() => { setPresentationMode(true); router.push("/dashboard"); }}
            className="btn-primary w-full h-11"
          >
            Start Presentation Tour
          </button>
          <p className="text-[11px] text-text-tertiary mt-3 text-center">
            Shortcut: <kbd className="px-1.5 py-0.5 rounded bg-surface-hover text-[10px]">Ctrl+Shift+P</kbd>
          </p>
        </div>

        <div className="compass-card p-6">
          <h3 className="font-semibold mb-1">Notifications</h3>
          <p className="text-xs text-text-secondary mb-4">Choose which live alerts appear in your feed</p>
          <div className="space-y-2">
            {NOTIF_OPTIONS.map((n) => (
              <label key={n.key} className="flex items-center justify-between p-3 rounded-xl bg-surface-hover/50 hover:bg-surface-hover transition-colors cursor-pointer">
                <span className="text-sm">{n.label}</span>
                <input
                  type="checkbox"
                  checked={notificationPrefs[n.key]}
                  onChange={(e) => {
                    setNotificationPref(n.key, e.target.checked);
                    toast(`${n.label} ${e.target.checked ? "enabled" : "disabled"}`, "info");
                  }}
                  className="accent-bucees-red w-4 h-4 rounded"
                />
              </label>
            ))}
          </div>
        </div>

        <div className="compass-card p-6 lg:col-span-2 border-bucees-red/20">
          <button type="button" onClick={handleLogout} className="w-full h-11 rounded-xl border border-bucees-red/30 text-bucees-red text-sm font-medium hover:bg-bucees-red-dim transition-colors">
            Sign Out
          </button>
        </div>
      </div>
    </div>
  );
}
