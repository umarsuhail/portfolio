"use client";
import { useRef } from "react";
import { ThemeProvider } from "@/components/ui/theme";
import { ToastProvider } from "@/components/ui/toast";
import { SiteFooter } from "./site-footer";
import { SiteNav } from "./site-nav";

/** Wraps the portfolio pages in native-kit's theme. The visitor can switch themes from the nav. */
export function SiteShell({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <ThemeProvider target={ref} storageKey="umar-theme" defaultTheme="nebula" defaultMaterial="glass">
      <div ref={ref} className="nk-root relative isolate" data-theme="nebula" data-material="glass">
        <ToastProvider>
          <SiteNav />
          {children}
          <SiteFooter />
        </ToastProvider>
      </div>
    </ThemeProvider>
  );
}
