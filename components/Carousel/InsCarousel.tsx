"use client";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState, useEffect } from "react";

export default function InsCarousel({
  children: slides,
  autoPlay = false,
  autoPlayDuration = 5000,
}: {
  children: React.ReactNode[];
  autoPlay?: boolean;
  autoPlayDuration?: number;
}) {
  const [curr, setCurr] = useState(1);
  const prev = () =>
    setCurr((curr) => (curr === 0 ? slides.length - 1 : curr - 1));
  const next = () =>
    setCurr((curr) => (curr === slides.length - 1 ? 0 : curr + 1));

  useEffect(() => {
    if (!autoPlay) {
      return;
    }
    const slide = setInterval(next, autoPlayDuration);
    return () => clearInterval(slide);
  }, []);
  return (
    <div className="overflow-hidden relative">
      <div
        className="flex transition-all ease-in-out duration-500 w-100"
        style={{ transform: `translateX(-${curr * 100}%)` }}
      >
        {slides}
      </div>
      <div className="absolute inset-0 flex items-center justify-between p-4">
        <button
          className="p-1 rounded-full shadow text-shadow-gray-800 cursor-pointer"
          onClick={prev}
        >
          <ChevronLeft size={40} />
        </button>
        <button
          className="p-1 rounded-full shadow text-shadow-gray-800 cursor-pointer"
          onClick={next}
        >
          <ChevronRight size={40} />
        </button>
      </div>
      <div className="absolute bottom-4 left-0 right-0">
        <div className="flex gap-2 justify-center items-center">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurr(i)}
              className={`cursor-pointer transition-all w-3 h-3 bg-white rounded-full ${
                curr === i ? " border-2 border-gray-500" : "bg-opacity-50"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
