"use client";

import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { ScrollProgress } from "@/components/scroll-progress";
import { CommandPalette } from "@/components/command-palette";
import { UvRouteLoader } from "@/components/uiverse";

export function LayoutShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      <ScrollProgress />
      <CommandPalette />
      <UvRouteLoader />
      <main id="main" className="flex-1">
        {children}
      </main>
      <Footer />
    </>
  );
}
