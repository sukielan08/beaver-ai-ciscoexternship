"use client";

import { useEffect } from "react";
import { useNexusStore } from "@/lib/nexus-store";

/** App-wide live store simulation — sales deplete stock and feed the Live Orders stream. */
export function useLiveStoreTick(intervalMs = 3500) {
  const tickLiveStore = useNexusStore((s) => s.tickLiveStore);

  useEffect(() => {
    // Seed a couple of sales so the feed isn't empty on first visit
    tickLiveStore();
    const id = setInterval(() => tickLiveStore(), intervalMs);
    return () => clearInterval(id);
  }, [tickLiveStore, intervalMs]);
}
