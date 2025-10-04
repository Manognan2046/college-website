import TotalNavbar from "@/components/Navbar/TotalNavbar";

import ScrollFadeIn from "../animations/ScrollFadeIn";

import {
  CarouselPlay,
  CarouselSlide,
} from "@/components/Carousel/carouselImgComponents";

export default function HomeHeader() {
  return (
    <ScrollFadeIn>
    <div className="relative w-full max-h-screen overflow-hidden">
      <CarouselPlay totalSlides={2}>
        <CarouselSlide slideNo={1} src="/college/slide1.jpg" />
        <CarouselSlide slideNo={2} src="/college/slide2.avif" />
      </CarouselPlay>

      <div className="absolute top-0 left-0 w-full z-20">
        <header className="sticky top-0 z-50 w-full border-0 bg-gradient-to-b from-black/80 to-transparent">
          <TotalNavbar />
        </header>
      </div>
      </div>
    </ScrollFadeIn>
  );
}
