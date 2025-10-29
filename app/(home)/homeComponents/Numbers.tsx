"use client";

import React, { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import {
  NumbersCarousel,
  NumbersCard,
} from "@/components/Carousel/NumbersCarousel";

export default function Numbers() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".Number-card",
        {
          opacity: 0,
          y: -50,
        },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          scrollTrigger: {
            trigger: ".Number-card",
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        }
      );
    });

    return () => ctx.revert();
  }, []);

  return (
      <div className="w-auto bg-blue-300 flex flex-col items-center justify-center py-10 px-7 m-2">
        <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold">
          Where academia thrives with synergy between fundamental and applied
          research.
        </h2>

        <NumbersCarousel>
          <NumbersCard
            number="200+ Faculty Members"
          text="Certified Instructors"
          
          />
          <NumbersCard number="5000+ Students" text="Accross all departments" />
          <NumbersCard number="100+ Courses" text="Accross all departments" />
          <NumbersCard
            number="200+ Faculty Members"
            text="Certified Instructors"
          />
          <NumbersCard number="5000+ Students" text="Accross all departments" />
          <NumbersCard number="100+ Courses" text="Accross all departments" />
        </NumbersCarousel>
      </div>
  );
}
