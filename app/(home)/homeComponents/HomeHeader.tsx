/* eslint-disable @typescript-eslint/no-explicit-any */
import TotalNavbar from "@/components/Navbar/TotalNavbar";

import SlickCarousel from "@/components/Carousel/carouselImgComponents";

import slide1 from "@/app/assets/college/slide1.jpg";
import slide2 from "@/app/assets/college/slide2.jpeg";
import slide3 from "@/app/assets/college/slide3.jpg";
import slide4 from "@/app/assets/college/slide4.png";

export default function HomeHeader() {
  return (
    <div className="relative w-full max-h-screen overflow-hidden">
      <SlickCarousel
        slides={[
          (slide1 as any).src ?? slide1,
          (slide2 as any).src ?? slide2,
          (slide3 as any).src ?? slide3,
          (slide4 as any).src ?? slide4,
        ]}
        autoplay
        autoplaySpeed={5000}
      />

      <div className="absolute top-0 left-0 w-full">
        <header className="sticky top-0 w-full border-0 bg-gradient-to-b from-black/80 to-transparent z-50">
          <TotalNavbar />
        </header>
      </div>
    </div>
  );
}
