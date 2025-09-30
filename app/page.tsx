import WhyChoseUs from "@/app/about/WhyChoseUs";
import AboutUs from "./about/about-us";
import HomeNavbar from "./HomeNavbar";

export default function Home() {
  return (
    <div className="flex flex-col w-full min-h-screen">
      <HomeNavbar/>
      <WhyChoseUs />
      <AboutUs />
    </div>
  );
}
