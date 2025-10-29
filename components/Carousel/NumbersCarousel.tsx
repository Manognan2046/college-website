import React from "react";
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
  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow,
    slidesToScroll,
    autoplay: true,
    autoplaySpeed: 2000,
    responsive: [
      {
        breakpoint: 1224,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };

  return (
    <div className="w-full pt-8">
      <Slider {...settings}>
        {slides.map((slide, i) => (
          <div key={i} className="px-2">
            <div className="card rounded-box grid h-20 place-items-center">
              <span className="text-2xl font-bold">{slide.number}</span>
              <span className="text-md">{slide.text}</span>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
}
