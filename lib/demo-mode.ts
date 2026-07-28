"use client";

/**
 * Presenter demo controls are implemented on the Zustand ops store.
 * This module re-exports a compatible hook for any legacy imports.
 */
import { useNexusStore } from "@/lib/nexus-store";

export function useDemoMode() {
  const demoControls = useNexusStore((s) => s.demoControls);
  const triggerDemoEvent = useNexusStore((s) => s.triggerDemoEvent);
  const resetDemoControls = useNexusStore((s) => s.resetDemoControls);

  return {
    state: {
      isActive: demoControls.weatherSpike || demoControls.wasteAlert || demoControls.securityEvent,
      temperature: demoControls.weatherSpike ? 101 : 78,
      weatherTriggered: demoControls.weatherSpike,
      expiryAlertActive: demoControls.wasteAlert,
    },
    toggleDemo: () => triggerDemoEvent("weather"),
    triggerWeatherSpike: () => triggerDemoEvent("weather"),
    triggerExpiryAlert: () => triggerDemoEvent("waste"),
    resetDemo: resetDemoControls,
  };
}
