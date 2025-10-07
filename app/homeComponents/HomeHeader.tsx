import TotalNavbar from "@/components/Navbar/TotalNavbar";

import {
  CarouselPlay,
  CarouselSlide,
} from "@/components/Carousel/carouselImgComponents"

import slide1 from "@/app/assets/college/slide1.jpg";

export default function HomeHeader() {
  return (
      <div className="relative w-full max-h-screen overflow-hidden">
        <CarouselPlay totalSlides={1} autoplay={6000}>
          <CarouselSlide slideNo={1} src={slide1.src} />
        </CarouselPlay>

        <div className="absolute top-0 left-0 w-full">
          <header className="sticky top-0 w-full border-0 bg-gradient-to-b from-black/80 to-transparent z-50">
            <TotalNavbar />
          </header>
        </div>
      </div>
  );
}
