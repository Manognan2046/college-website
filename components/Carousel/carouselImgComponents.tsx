"use client";

/* eslint-disable @typescript-eslint/no-explicit-any */
import React from "react";
import Slider from "react-slick";

type SlideItem = string | React.ReactNode;

export default function SlickCarousel({
  slides,
  autoplay = true,
  autoplaySpeed = 500,
}: {
  slides: SlideItem[];
  autoplay?: boolean;
  autoplaySpeed?: number;
}) {
  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    fade: true,
    cssEase: "linear",
    autoplay,
    autoplaySpeed,
    arrows: true,
  } as any;

  return (
    <div className="w-full">
      <Slider {...settings}>
        {slides.map((s, i) => (
          <div key={i} className="w-full">
            {typeof s === "string" ? (
              <img
                src={s}
                alt={`slide-${i}`}
                className="w-full aspect-[16/10] md:aspect-[16/7] xl:h-screen object-cover"
              />
            ) : (
              s
            )}
          </div>
        ))}
      </Slider>
    </div>
  );
}
