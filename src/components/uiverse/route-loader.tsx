"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { UvPageLoader } from "@/components/uiverse/loader";

/** Brief overlay on route change — Uiverse neon loader */
export function UvRouteLoader() {
  const path = usePathname();
  const [show, setShow] = useState(false);

  useEffect(() => {
    setShow(true);
    const t = setTimeout(() => setShow(false), 420);
    return () => clearTimeout(t);
  }, [path]);

  if (!show) return null;
  return <UvPageLoader label="Navigating" />;
}
