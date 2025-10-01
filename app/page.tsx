import WhyChoseUs from "@/app/about/WhyChoseUs";
import AboutUs from "./about/about-us";
import HomeHeader from "./homeComponents/HomeHeader";

export default function Home() {
  return (
    <div className="flex flex-col w-full min-h-screen">
      <HomeHeader/>
      <WhyChoseUs />
      <AboutUs />
    </div>
  );
}
