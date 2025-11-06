/* eslint-disable @typescript-eslint/no-explicit-any */

"use client";

import React from "react";
import {
  Navbar,
  type NavbarMenuData,
} from "../../../../components/Navbar/NavbarComponents";

function safeLabel(item: any) {
  if (!item) return "-";
  return item.title || item.name || item.code || String(item);
}

export default function DepartmentNavbar({ dept }: { dept: any }) {
  const code = dept?.code || "unknown";
  const base = `/academics/departments/${code}`;

  const menus: NavbarMenuData[] = [
    {
      label: "Overview",
      position: "left",
      items: [{ href: base, label: "Overview" }],
    },
    {
      label: "Courses",
      position: "left",
      items: [{ href: `${base}/courses`, label: "Courses" }],
    },
    {
      label: "Faculty",
      position: "left",
      items: [{ href: `${base}/faculty`, label: "Faculty" }],
    },
    {
      label: "Students",
      position: "left",
      items: [{ href: `${base}/students`, label: "Students" }],
    },
    {
      label: "Research",
      position: "right",
      items:
        dept?.researchAreas && dept.researchAreas.length > 0
          ? dept.researchAreas.map((r: any, i: number) => ({
              href: `${base}/research#area-${i}`,
              label: String(r),
            }))
          : [{ href: `${base}/research`, label: "Research" }],
    },
    {
      label: "Projects",
      position: "right",
      items: [{ href: `${base}/projects`, label: "Projects" }],
    },
    {
      label: "Publications",
      position: "right",
      items: [{ href: `${base}/publications`, label: "Publications" }],
    },
    {
      label: "Programs",
      position: "right",
      items: [{ href: `${base}/programs`, label: "Programs" }],
    },
    {
      label: "Placements",
      position: "right",
      items: [{ href: `${base}/placements`, label: "Placements" }],
    },
  ];

  return (
    <div className="top-0 left-0 w-full">
      <header className="sticky top-0 w-full border-0 bg-blue-400 z-50">
        <Navbar menus={menus} />
      </header>
    </div>
  );
}
