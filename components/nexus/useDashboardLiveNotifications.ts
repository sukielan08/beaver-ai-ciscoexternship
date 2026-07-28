"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { generateLiveNotification, randomDashboardIntervalMs } from "@/lib/live-notifications";
import { useNexusStore } from "@/lib/nexus-store";
import { toast } from "@/components/nexus/Toast";

/** On /dashboard, push a random live notification every 10–20 seconds. */
export function useDashboardLiveNotifications() {
  const pathname = usePathname();
  const pushLiveNotification = useNexusStore((s) => s.pushLiveNotification);

  useEffect(() => {
    if (pathname !== "/dashboard") return;

    let timeout: ReturnType<typeof setTimeout>;

    function scheduleNext() {
      timeout = setTimeout(() => {
        const notification = generateLiveNotification();
        pushLiveNotification(notification);

        const prefs = useNexusStore.getState().notificationPrefs;
        if (prefs[notification.category]) {
          toast(notification.title, notification.severity === "critical" ? "warning" : "info");
        }

        scheduleNext();
      }, randomDashboardIntervalMs());
    }

    scheduleNext();

    return () => clearTimeout(timeout);
  }, [pathname, pushLiveNotification]);
}
