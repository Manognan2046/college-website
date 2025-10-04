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
} from "@/components/carouselImgComponents";

import ScrollFadeIn from "../animations/ScrollFadeIn";

export default function HomeHeader() {
  return (
    <ScrollFadeIn><div className="relative w-full h-[56.25vw] max-h-screen overflow-hidden">
      <CarouselPlay>
        <CarouselContainer>
          <CarouselSlide alt="Slide 1" src="/college/slide1.jpg" />
          <CarouselSlide alt="Slide 1" src="/college/images.jpg" />
          <CarouselSlide alt="Slide 1" src="/college/Untitled.jpg" />
        </CarouselContainer>
      </CarouselPlay>

      <div className="absolute top-0 left-0 w-full z-20">
        <Navbar>
            <NavbarMenu label="Home" position="left">
            <NavbarItem href="#about-us">About Us</NavbarItem>
            <NavbarItem href="#institute-overview">Institute Overview</NavbarItem>
            <NavbarItem href="/about/education">Education at UCEOU</NavbarItem>
            </NavbarMenu>

            <NavbarMenu label="Academics" position="left">
            <NavbarItem href="/academics/departments">Departments</NavbarItem>
            <NavbarItem href="/academics/centers">Centers</NavbarItem>
            <NavbarItem href="/academics/calendar">Academic Calendar</NavbarItem>
            <NavbarItem href="/academics/affairs">Academic Affairs</NavbarItem>
            <NavbarItem href="/academics/examination-cell">Examination Cell</NavbarItem>
            </NavbarMenu>

            <NavbarMenu label="Research" position="left">
            <NavbarItem href="/research/featured">Featured Research</NavbarItem>
            <NavbarItem href="/research/publications">Publications</NavbarItem>
            <NavbarItem href="/research/projects">Projects</NavbarItem>
            <NavbarItem href="/research/centers">Research Centers</NavbarItem>
            </NavbarMenu>

            <NavbarMenu label="Facilities" position="left">
            <NavbarItem href="/facilities/hostel">Hostel</NavbarItem>
            <NavbarItem href="/facilities/health-care">Health Care</NavbarItem>
            <NavbarItem href="/facilities/library">Library</NavbarItem>
            <NavbarItem href="/facilities/student-activities">Student Activities</NavbarItem>
            <NavbarItem href="/facilities/cafeteria">Cafeteria</NavbarItem>
            <NavbarItem href="/facilities/gym">Gym</NavbarItem>
            </NavbarMenu>

            <NavbarMenu label="People" position="left">
            <NavbarItem href="/people/faculty">Faculty</NavbarItem>
            <NavbarItem href="/people/staff">Staff</NavbarItem>
            <NavbarItem href="/people/students">Students</NavbarItem>
            <NavbarItem href="/people/faculty-recruitment">Faculty Recruitment</NavbarItem>
            <NavbarItem href="/people/staff-recruitment">Staff Recruitment</NavbarItem>
            <NavbarItem href="/people/post-doc-fellowship">Post Doctoral Fellowship</NavbarItem>
            </NavbarMenu>

            <NavbarMenu label="Administration">
            <NavbarItem href="/administration/bog">BOG</NavbarItem>
            <NavbarItem href="/administration/directorates">Directorates</NavbarItem>
            <NavbarItem href="/administration/key-administrations">Key Administrations</NavbarItem>
            <NavbarItem href="/administration/deans">Deans</NavbarItem>
            </NavbarMenu>

            <NavbarMenu label="Services">
            <NavbarItem href="/services/e-resources">E Resources</NavbarItem>
            <NavbarItem href="/services/admissions">Admissions</NavbarItem>
            <NavbarItem href="/services/courses-offered">Courses Offered</NavbarItem>
            </NavbarMenu>

            <NavbarMenu label="Connect">
            <NavbarItem href="/connect/industry">Industry</NavbarItem>
            <NavbarItem href="/connect/alumni">Alumni</NavbarItem>
            <NavbarItem href="/connect/placement">Placement</NavbarItem>
            <NavbarItem href="/connect/recruitment-portal">Recruitment Portal</NavbarItem>
            <NavbarItem href="/connect/tech-symposium">Student's Symposium</NavbarItem>
            <NavbarItem href="/connect/contact-us">Contact Us</NavbarItem>
            </NavbarMenu>
        </Navbar>
      </div>
    </div></ScrollFadeIn>
  );
}
