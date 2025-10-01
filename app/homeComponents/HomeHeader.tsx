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
          <NavbarMenu label="Home" position="left">
            <NavbarItem href="#about-us">About Us</NavbarItem>
            <NavbarItem href="/about/team">Institute Overview</NavbarItem>
            <NavbarItem href="/about/history">Education at UCEOU</NavbarItem>
          </NavbarMenu>

          <NavbarMenu label="Academics" position="left">
            <NavbarItem href="/academics/departments">Departments</NavbarItem>
            <NavbarItem href="/academics/centers">Centers</NavbarItem>
            <NavbarItem href="/academics/academic-calendar">
              Academic Calendar
            </NavbarItem>
            <NavbarItem href="/academics/academic-affairs">
              Academic Affairs
            </NavbarItem>
            <NavbarItem href="/academics/academic-affairs">
              Examination Cell
            </NavbarItem>
          </NavbarMenu>

          <NavbarMenu label="Research" position="left">
            <NavbarItem href="/research/academic-affairs">
              Featured Research
            </NavbarItem>
            <NavbarItem href="/research/publications">Publications</NavbarItem>
            <NavbarItem href="/research/projects">Projects</NavbarItem>
            <NavbarItem href="/research/centers">Research Centers</NavbarItem>
          </NavbarMenu>

          <NavbarMenu label="Facilities" position="left">
            <NavbarItem href="/facilities/hostel">Hostel</NavbarItem>
            <NavbarItem href="/facilities/health-care">Health Care</NavbarItem>
            <NavbarItem href="/facilities/library">Library</NavbarItem>
            <NavbarItem href="/facilities/student-activities">
              Student Activities
            </NavbarItem>
            <NavbarItem href="/facilities/cafeteria">Cafeteria</NavbarItem>
            <NavbarItem href="/facilities/gym">Gym</NavbarItem>
          </NavbarMenu>

          <NavbarMenu label="People" position="left">
            <NavbarItem href="/facilities/hostel">Faculty</NavbarItem>
            <NavbarItem href="/facilities/health-care">Staff</NavbarItem>
            <NavbarItem href="/facilities/library">Students</NavbarItem>
            <NavbarItem href="/facilities/student-activities">
              Faculty Recruitment
            </NavbarItem>
            <NavbarItem href="/facilities/cafeteria">
              Staff Recruitment
            </NavbarItem>
            <NavbarItem href="/facilities/gym">
              Post Doctoral Fellowship
            </NavbarItem>
          </NavbarMenu>

          <NavbarMenu label="Administration">
            <NavbarItem href="/facilities/hostel">BOG</NavbarItem>
            <NavbarItem href="/facilities/health-care">Directorates</NavbarItem>
            <NavbarItem href="/facilities/student-activities">
              Key Administrations
            </NavbarItem>
            <NavbarItem href="/facilities/library">Deans</NavbarItem>
          </NavbarMenu>

          <NavbarMenu label="Services">
            <NavbarItem href="/connect/industry">E Resources</NavbarItem>
            <NavbarItem href="/connect/alumni">Admissions</NavbarItem>
            <NavbarItem href="https://www.ouceplacements.com/">
              Courses Offered
            </NavbarItem>
          </NavbarMenu>

          <NavbarMenu label="Connect">
            <NavbarItem href="/connect/industry">Industry</NavbarItem>
            <NavbarItem href="/connect/alumni">Alumni</NavbarItem>
            <NavbarItem href="https://www.ouceplacements.com/">
              Placement
            </NavbarItem>
            <NavbarItem href="/connect/recruitment-portal">
              Recruitment Portal
            </NavbarItem>
            <NavbarItem href="/connect/tech-symposium">
              Student's Symposium
            </NavbarItem>
            <NavbarItem href="/connect/contact-us">Contact Us</NavbarItem>
          </NavbarMenu>
        </Navbar>
      </div>
    </div>
  );
}
