import Image from "next/image";
import { SiteNavbar } from "@/components/SiteNavbar";
import WhyChoseUs from "@/app/about/WhyChoseUs";
import AboutUs from "./about/about-us";

export default function Home() {
  return (
    <div className="flex flex-col w-full min-h-screen">
      <div className="relative w-full h-[56.25vw] max-h-screen overflow-hidden">
        <Image
          src="/slide1.jpg"
          alt="Background"
          fill
          priority
          className="object-cover object-center"
        />
        <div className="absolute top-0 left-0 w-full z-20">
          <SiteNavbar />
        </div>
      </div>

      {/* Additional Content Section */}
      {/**/}
      <WhyChoseUs/>
      <AboutUs />
    </div>
  );
}
