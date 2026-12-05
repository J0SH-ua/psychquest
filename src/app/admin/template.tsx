"use client";

import { useLayoutEffect, useRef } from "react";
import { usePathname } from "next/navigation";

export default function AdminTemplate({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const routeRef = useRef<HTMLDivElement | null>(null);

  useLayoutEffect(() => {
    const route = routeRef.current;
    if (!route) return;

    // Replay the entrance on cached revisits; this never depends on a loading boundary.
    route.style.animation = "none";
    void route.offsetHeight;
    route.style.removeProperty("animation");
  }, [pathname]);

  return (
    <div
      key={pathname}
      ref={routeRef}
      data-pq-route-entry={pathname ?? "/"}
      className="pq-route-enter min-w-0 w-full max-w-full"
    >
      {children}
    </div>
  );
}
