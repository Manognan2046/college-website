import Image from "next/image";
import {Navbar, NavbarItem, NavbarLink, NavbarMenu } from "@/components/SiteNavbar";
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
          <Navbar>
            <NavbarLink href="/">Home</NavbarLink>

            <NavbarMenu label="About">
              <NavbarItem href="#about-us">About Us</NavbarItem>
              <NavbarItem href="/about/team">Team</NavbarItem>
              <NavbarItem href="/about/history">History</NavbarItem>
              <NavbarItem href="/about/campus">Campus</NavbarItem>
            </NavbarMenu>

            <NavbarMenu label="Academics">
              <NavbarItem href="/programs/ug">Departments</NavbarItem>
              <NavbarItem href="/programs/pg">Graduate</NavbarItem>
              <NavbarItem href="/programs/phd">PhD</NavbarItem>
            </NavbarMenu>

            <NavbarMenu label="Centers">
              <NavbarItem href="/programs/ug">Undergraduate</NavbarItem>
              <NavbarItem href="/programs/pg">Graduate</NavbarItem>
            </NavbarMenu>

            <NavbarLink href="/">Placements</NavbarLink>

            <NavbarLink href="/">Examination Cell</NavbarLink>

            <NavbarMenu label="Facilities">
              <NavbarItem href="/programs/ug">Undergraduate</NavbarItem>
              <NavbarItem href="/programs/pg">Graduate</NavbarItem>
            </NavbarMenu>
          </Navbar>
        </div>
      </div>

      <WhyChoseUs />
      <AboutUs />
    </div>
  );
}
