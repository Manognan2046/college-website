import TotalNavbar from "@/components/Navbar/TotalNavbar";

import {
  CarouselPlay,
  CarouselSlide,
} from "@/components/Carousel/carouselImgComponents"

import slide1 from "@/app/assets/college/slide1.jpg";
import slide2 from "@/app/assets/college/slide2.jpeg";
import slide3 from "@/app/assets/college/slide3.jpg";
import slide4 from "@/app/assets/college/slide4.png";

export default function HomeHeader() {
  return (
    <div className="relative w-full max-h-screen overflow-hidden">
      <CarouselPlay totalSlides={4} autoplay={6000}>
        <CarouselSlide slideNo={1} src={slide1.src} />
        <CarouselSlide slideNo={2} src={slide2.src} />
        <CarouselSlide slideNo={3} src={slide3.src} />
        <CarouselSlide slideNo={4} src={slide4.src} />
      </CarouselPlay>

      <div className="absolute top-0 left-0 w-full">
        <header className="sticky top-0 w-full border-0 bg-gradient-to-b from-black/80 to-transparent z-50">
          <TotalNavbar />
        </header>
      </div>
    </div>
  );
}
