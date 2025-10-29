"use client";

import React, { useEffect, useState } from "react";
import Slider from "react-slick";

type SlideItem = {
  number: string;
  text: string;
};

export default function NumbersCarousel() {
  return (
    <SlickCarousel
      slides={[
        { number: "200+ Faculty Members", text: "Certified Instructors" },
        { number: "5000+ Students", text: "Across All Departments" },
        { number: "100+ Labs", text: "Well Equipped Facilities" },
        { number: "50+ Research Papers", text: "Published Annually" },
        { number: "5000+ Students", text: "Across All Departments" },
        { number: "100+ Labs", text: "Well Equipped Facilities" },
        { number: "50+ Research Papers", text: "Published Annually" },
      ]}
      slidesToShow={4}
      slidesToScroll={1}
    />
  );
}

function SlickCarousel({
  slides,
  slidesToShow,
  slidesToScroll,
}: {
  slides: SlideItem[];
  slidesToShow?: number;
  slidesToScroll?: number;
  autoplay?: boolean;
  autoplaySpeed?: number;
  infinite?: boolean;
}) {
  const [computedSlides, setComputedSlides] = useState<number>(
    Math.min(slidesToShow ?? 4, slides.length)
  );
  const [useSlick, setUseSlick] = useState<boolean>(true);

  //bug
  const compute = (w: number) => { 
    if (w < 320) return { use: false, count: 1 }; //really small
    if (w >= 1200) return { use: true, count: Math.min(4, slides.length) };
    if (w >= 1024) return { use: true, count: Math.min(4, slides.length) };
    if (w >= 768) return { use: true, count: Math.min(3, slides.length) };
    if (w >= 480) return { use: true, count: Math.min(2, slides.length) };
    return { use: true, count: 1 };
  };

  useEffect(() => {
    const update = () => {
      if (typeof window === "undefined") return;
      const { use, count } = compute(window.innerWidth);
      setUseSlick(use);
      setComputedSlides(count);
    };

    update();
    window.addEventListener("resize", update);
    // run the function after 0.1sec
    const t = setTimeout(() => window.dispatchEvent(new Event("resize")), 100);
    return () => {
      window.removeEventListener("resize", update);
      clearTimeout(t);
    };
  }, [slides.length, slidesToShow]);

  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: computedSlides,
    slidesToScroll: slidesToScroll ?? 1,
    autoplay: true,
    autoplaySpeed: 2000,
  };

  if (!useSlick) {
    return (
      <div className="w-full grid grid-cols-1 gap-4 pt-8">
        {slides.map((slide, i) => (
          <div key={i} className="px-2">
            <div className="card rounded-box grid h-20 place-items-center">
              <span className="text-lg font-bold lg:text-2xl">
                {slide.number}
              </span>
              <span className="text-md">{slide.text}</span>
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="w-full pt-8">
      <Slider {...settings}>
        {slides.map((slide, i) => (
          <div key={i} className="px-2">
            <div className="card rounded-box grid h-20 place-items-center">
              <span className="text-lg font-bold lg:text-2xl">
                {slide.number}
              </span>
              <span className="text-md">{slide.text}</span>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
}
