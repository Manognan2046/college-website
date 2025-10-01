import {
  Navbar,
  NavbarItem,
  NavbarLink,
  NavbarMenu,
} from "@/components/NavbarComponents";
import {
  CarouselPlay,
  CarouselContainer,
  CarouselSlide,
} from "@/components/carouselComponents";

export default function HomeHeader() {
  return (
    <div className="relative w-full h-[56.25vw] max-h-screen overflow-hidden">
      <CarouselPlay>
        <CarouselContainer>
          <CarouselSlide alt="Slide 1" src="/college/slide1.jpg" />
          <CarouselSlide alt="Slide 1" src="/college/images.jpg" />
          <CarouselSlide alt="Slide 1" src="/college/Untitled.jpg" />
        </CarouselContainer>
      </CarouselPlay>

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
            <NavbarItem href="/academics/departments">Departments</NavbarItem>
          </NavbarMenu>

          <NavbarMenu label="Centers">
            <NavbarItem href="/programs/ug">...</NavbarItem>
          </NavbarMenu>

          <NavbarLink href="https://www.ouceplacements.com/">
            Placements
          </NavbarLink>

          <NavbarLink href="/">Examination Cell</NavbarLink>

          <NavbarMenu label="Facilities">
            <NavbarItem href="/programs/ug">...</NavbarItem>
          </NavbarMenu>
        </Navbar>
      </div>
    </div>
  );
}
