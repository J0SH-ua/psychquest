"use client";

import { usePathname } from "next/navigation";

export default function AdminTemplate({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  return (
    <div key={pathname} className="pq-route-enter min-w-0 w-full max-w-full">
      {children}
    </div>
  );
}
