"use client";

import React, { useEffect } from "react";

import NumbersCarousel from "@/components/Carousel/NumbersCarousel";

export default function Numbers() {
  return (
    <div className="w-auto bg-blue-300 flex flex-col items-center justify-center py-10 px-7 m-2">
      <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold">
        Where academia thrives with synergy between fundamental and applied
        research.
      </h2>
      <NumbersCarousel/>
    </div>
  );
}
