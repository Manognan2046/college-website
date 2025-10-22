"use client";

import * as React from "react";

import IntersectionAnimation from "@/app/animations/IntersectionAnimation";

const CarouselContext = React.createContext<{
  totalSlides: number;
  current: number;
  setCurrent: (n: number) => void;
} | null>(null);

export function CarouselPlay({
  totalSlides,
  children,
  autoplay = 5000,
  pauseOnHover = false,
}: {
  totalSlides: number;
  children: React.ReactNode;
  autoplay?: number; // milliseconds, 0 = disabled
  pauseOnHover?: boolean;
}) {
  const [current, setCurrent] = React.useState(1);
  const pausedRef = React.useRef(false);

  React.useEffect(() => {
    if (!autoplay || totalSlides <= 1) return;
    const tick = () => setCurrent((c) => (c % totalSlides) + 1);
    const id = setInterval(() => {
      if (!pausedRef.current) tick();
    }, autoplay);
    return () => clearInterval(id);
  }, [autoplay, totalSlides]);

  const containerRef = React.useRef<HTMLDivElement | null>(null);

  React.useEffect(() => {
    const el = containerRef.current;
    if (!el || !pauseOnHover) return;
    const onEnter = () => (pausedRef.current = true);
    const onLeave = () => (pausedRef.current = false);
    el.addEventListener("mouseenter", onEnter);
    el.addEventListener("mouseleave", onLeave);
    return () => {
      el.removeEventListener("mouseenter", onEnter);
      el.removeEventListener("mouseleave", onLeave);
    };
  }, [pauseOnHover]);

  return (
    <CarouselContext.Provider value={{ totalSlides, current, setCurrent }}>
      <div ref={containerRef} className="carousel w-full">
        {children}
      </div>
    </CarouselContext.Provider>
  );
}

export function CarouselSlide({
  slideNo,
  src,
}: {
  slideNo: number;
  src: string;
}) {
  const ctx = React.useContext(CarouselContext);
  const total = ctx?.totalSlides ?? 1;
  const current = ctx?.current ?? 1;
  const setCurrent = ctx?.setCurrent ?? (() => {});

  const prevIndex = ((slideNo - 2 + total) % total) + 1;
  const nextIndex = (slideNo % total) + 1;
  const currID = `slide${slideNo}`;

  const visible = current === slideNo;

  return (
    <div
      id={currID}
      className={
        "carousel-item relative w-full " + (visible ? "block" : "hidden")
      }
    >
      <IntersectionAnimation
        animation="animate-fadein"
        rem={true}
        duration={0.1}
      >
        <img
          src={src}
          className="w-full aspect-[16/10] md:aspect-[16/7] xl:h-screen object-cover"
        />
      </IntersectionAnimation>
      <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
        <button
          onClick={() => setCurrent(prevIndex)}
          className="btn text-4xl bg-transparent border-0"
          aria-label="Previous slide"
        >
          ❮
        </button>
        <button
          onClick={() => setCurrent(nextIndex)}
          className="btn text-4xl bg-transparent border-0"
          aria-label="Next slide"
        >
          ❯
        </button>
      </div>
    </div>
  );
}
