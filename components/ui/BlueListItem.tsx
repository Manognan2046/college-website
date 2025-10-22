"use client";

import React, { useRef } from "react";
import { Link2Icon } from "lucide-react";

const BlueListItem = ({ href, name }: { href: string; name: string }) => {
  const listItemRef = useRef<HTMLLIElement>(null);

  const handleMouseEnter = (e: React.MouseEvent<HTMLLIElement>) => {
    const listItem = listItemRef.current;
    if (!listItem) return;

    const circle = document.createElement("span");
    circle.classList.add("circle");

    const rect = listItem.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    circle.style.left = `${x}px`;
    circle.style.top = `${y}px`;

    listItem.appendChild(circle);
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLLIElement>) => {
    const listItem = listItemRef.current;
    if (!listItem) return;

    const circles = Array.from(
      listItem.querySelectorAll<HTMLSpanElement>(".circle")
    );
    if (circles.length === 0) return;

    const rect = listItem.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    circles.forEach((circle) => {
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
        className="relative cursor-pointer group ListItem overflow-hidden"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        <span className="relative z-10 flex transition-all group-hover:text-white duration-300 ease-in-out delay-100">
          <div className="rounded-full my-auto mx-2 group-hover:text-white duration-300 ease-in-out delay-100">
            <Link2Icon />
          </div>
          {name}
        </span>
      </li>
    </a>
  );
};

export default BlueListItem;
