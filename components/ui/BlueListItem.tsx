"use client";

import React, { useRef } from "react";
import { Link2Icon } from "lucide-react";

const BlueListItem = ({ href, name }: { href: string; name: string }) => {
  const listItemRef = useRef<HTMLLIElement>(null);
  const hoverTimeoutRef = useRef<number | null>(null);
  const lastPosRef = useRef<{ x: number; y: number } | null>(null);

  const handleMouseEnter = (e: React.MouseEvent<HTMLLIElement>) => {
    const listItem = listItemRef.current;
    if (!listItem) return;

    const rect = listItem.getBoundingClientRect();
    lastPosRef.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };

    //0.5s timer before creating the ripple to avoid multiple ripples
    if (hoverTimeoutRef.current) {
      window.clearTimeout(hoverTimeoutRef.current);
    }
    // timeout
    hoverTimeoutRef.current = window.setTimeout(() => {
      if (!listItem || !listItem.matches(":hover")) return;

      if (listItem.querySelector(".circle")) return;

      const circle = document.createElement("span");
      circle.classList.add("circle");

      const pos = lastPosRef.current;
      if (pos) {
        circle.style.left = `${pos.x}px`;
        circle.style.top = `${pos.y}px`;
      }

      listItem.appendChild(circle);
      hoverTimeoutRef.current = null;
    }, 200);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLLIElement>) => {
    const listItem = listItemRef.current;
    if (!listItem) return;
    const rect = listItem.getBoundingClientRect();
    lastPosRef.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLLIElement>) => {
    const listItem = listItemRef.current;
    if (!listItem) return;
    // clear any pending hover timer
    if (hoverTimeoutRef.current) {
      window.clearTimeout(hoverTimeoutRef.current);
      hoverTimeoutRef.current = null;
    }

    const circles = Array.from(
      listItem.querySelectorAll<HTMLSpanElement>(".circle")
    );
    if (circles.length === 0) return;

    const rect = listItem.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    circles.forEach((circle) => {
      // move the circle to the leave point and shrink
      circle.style.left = `${x}px`;
      circle.style.top = `${y}px`;
      circle.classList.add("shrink");
      setTimeout(() => {
        if (circle.parentElement === listItem) listItem.removeChild(circle);
      }, 500);
    });

    return;
  };

  return (
    <a href={href}>
      <li
        ref={listItemRef}
        className="w-full relative cursor-pointer group ListItem overflow-hidden"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onMouseMove={handleMouseMove}
      >
        <span className="relative z-10 flex transition-all duration-300 ease-in group-hover:delay-200 group-hover:text-white">
          <div className="rounded-full my-auto mx-2 transition-colors duration-300 ease-in group-hover:delay-200 group-hover:text-white">
            <Link2Icon />
          </div>
          {name}
        </span>
      </li>
    </a>
  );
};

export default BlueListItem;
