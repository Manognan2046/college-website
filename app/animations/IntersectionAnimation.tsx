"use client";

/* eslint-disable @typescript-eslint/no-explicit-any */
import React from "react";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";

type IAProps = {
  children: React.ReactNode;
  duration?: number;
  rem?: boolean;
  animation?: string;
  stagger?: number;
};

const IntersectionAnimation = ({
  children,
  duration = 0.6,
  rem = false,
  animation,
  stagger = 0.08,
}: IAProps) => {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const childrenArray = Array.from(el.children) as HTMLElement[];
    const targets = childrenArray.length > 0 ? childrenArray : [el];

    const ctx = gsap.context(() => {
      gsap.fromTo(
        targets,
        { opacity: 0, y: 14 },
        {
          opacity: 1,
          y: 0,
          duration: duration,
          stagger: stagger,
          ease: "power2.out",
        }
      );
    }, el);

    return () => ctx.revert();
  }, [duration, stagger]);

  return <div ref={ref as any}>{children}</div>;
};

export default IntersectionAnimation;
