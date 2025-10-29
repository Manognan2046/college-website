import TotalNavbar from "@/components/Navbar/TotalNavbar";

import SlickCarousel from "@/components/Carousel/carouselImgComponents";

import slide1 from "@/app/assets/college/slide1.jpg";
import slide2 from "@/app/assets/college/slide2.jpeg";
import slide3 from "@/app/assets/college/slide3.jpg";
import slide4 from "@/app/assets/college/slide4.png";

export default function HomeHeader() {
  return (
    <div className="relative w-full max-h-screen overflow-hidden">
      {/* build slides as nodes and pass to SlickCarousel (slides prop) */}
      <SlickCarousel
        slides={[
          <div key={1} className="h-screen w-full">
            <div
              className="h-full w-full bg-cover bg-center"
              style={{
                backgroundImage: `url(${(slide1 as any).src ?? slide1})`,
              }}
              role="img"
              aria-label="Campus slide 1"
            />
          </div>,
          <div key={2} className="h-screen w-full">
            <div
              className="h-full w-full bg-cover bg-center"
              style={{
                backgroundImage: `url(${(slide2 as any).src ?? slide2})`,
              }}
              role="img"
              aria-label="Campus slide 2"
            />
          </div>,
          <div key={3} className="h-screen w-full">
            <div
              className="h-full w-full bg-cover bg-center"
              style={{
                backgroundImage: `url(${(slide3 as any).src ?? slide3})`,
              }}
              role="img"
              aria-label="Campus slide 3"
            />
          </div>,
          <div key={4} className="h-screen w-full">
            <div
              className="h-full w-full bg-cover bg-center"
              style={{
                backgroundImage: `url(${(slide4 as any).src ?? slide4})`,
              }}
              role="img"
              aria-label="Campus slide 4"
            />
          </div>,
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
