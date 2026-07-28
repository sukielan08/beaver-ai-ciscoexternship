"use client";

import { useEffect } from "react";
import { useNexusStore } from "@/lib/nexus-store";

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const theme = useNexusStore((s) => s.theme);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    document.documentElement.classList.toggle("dark", theme === "dark");
    document.documentElement.classList.toggle("light", theme === "light");
  }, [theme]);

  return <>{children}</>;
}
