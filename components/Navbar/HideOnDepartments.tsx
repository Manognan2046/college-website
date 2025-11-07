"use client";
import React from "react";
import { usePathname } from "next/navigation";

export default function HideOnDepartments({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  // Hide children when inside any /academics/departments route
  if (pathname && pathname.startsWith("/academics/departments")) {
    return null;
  }

  return <>{children}</>;
}
