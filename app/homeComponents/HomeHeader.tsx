import TotalNavbar from "@/components/Navbar/TotalNavbar";

import ScrollFadeIn from "../animations/ScrollFadeIn";

import {
  CarouselPlay,
  CarouselSlide,
} from "@/components/Carousel/carouselImgComponents"

import slide1 from "@/app/assets/college/slide1.jpg";
import slide2 from "@/app/assets/college/slide2.avif";

export default function HomeHeader() {
  return (
      <div className="relative w-full max-h-screen overflow-hidden">
        <CarouselPlay totalSlides={2} autoplay={6000}>
          <CarouselSlide slideNo={1} src={slide1.src} />
          {/* todo: change the .src to appropriate path */}
          <CarouselSlide slideNo={2} src={slide2.src} />
        </CarouselPlay>

        <div className="absolute top-0 left-0 w-full">
          <header className="sticky top-0 w-full border-0 bg-gradient-to-b from-black/80 to-transparent z-50">
            <TotalNavbar />
          </header>
        </div>
      </div>
  );
}
