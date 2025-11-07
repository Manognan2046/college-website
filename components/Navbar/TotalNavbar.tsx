import { Navbar, NavbarMenuData } from "@/components/Navbar/NavbarComponents";

const menuConfig: NavbarMenuData[] = [
  {
    label: "Home",
    position: "left",
    items: [
      { href: "/#about-us", label: "About Us" },
      { href: "/#institute-overview", label: "Institute Overview" },
      // { href: "/#educationAtUCEOU", label: "Education at UCEOU" },
    ],
  },
  {
    label: "Academics",
    position: "left",
    items: [
      { href: "/academics/departments", label: "Departments" },
      { href: "/academics/centers", label: "Centers" },
      { href: "/academics/calendar", label: "Academic Calendar" },
      { href: "/academics/affairs", label: "Academic Affairs" },
      { href: "/academics/examination-cell", label: "Examination Cell" },
    ],
  },
  {
    label: "Research",
    position: "left",
    items: [
      { href: "/research/featured", label: "Featured Research" },
      { href: "/research/publications", label: "Publications" },
      { href: "/research/projects", label: "Projects" },
      { href: "/research/centers", label: "Research Centers" },
    ],
  },
  {
    label: "Facilities",
    position: "left",
    items: [
      { href: "/facilities/hostel", label: "Hostel" },
      { href: "/facilities/health-care", label: "Health Care" },
      { href: "/facilities/library", label: "Library" },
      {
        href: "/facilities/student-activities",
        label: "Student Activities",
      },
      { href: "/facilities/cafeteria", label: "Cafeteria" },
      { href: "/facilities/gym", label: "Gym" },
    ],
  },
  {
    label: "People",
    position: "left",
    items: [
      { href: "/people/faculty", label: "Faculty" },
      { href: "/people/staff", label: "Staff" },
      { href: "/people/students", label: "Students" },
      {
        href: "/people/faculty-recruitment",
        label: "Faculty Recruitment",
      },
      {
        href: "/people/staff-recruitment",
        label: "Staff Recruitment",
      },
      {
        href: "/people/post-doc-fellowship",
        label: "Post Doctoral Fellowship",
      },
    ],
  },
  {
    label: "Administration",
    items: [
      { href: "/administration/bog", label: "BOG" },
      {
        href: "/administration/directorates",
        label: "Directorates",
      },
      {
        href: "/administration/key-administrations",
        label: "Key Administrations",
      },
      { href: "/administration/deans", label: "Deans" },
    ],
  },
  {
    label: "Services",
    items: [
      { href: "/services/e-resources", label: "E Resources" },
      { href: "/services/admissions", label: "Admissions" },
      {
        href: "/services/courses-offered",
        label: "Courses Offered",
      },
    ],
  },
  {
    label: "Connect",
    items: [
      { href: "/connect/industry", label: "Industry" },
      { href: "/connect/alumni", label: "Alumni" },
      { href: "/connect/placement", label: "Placement" },
      {
        href: "/connect/recruitment-portal",
        label: "Recruitment Portal",
      },
      {
        href: "/connect/tech-symposium",
        label: "Student's Symposium",
      },
      { href: "/connect/contact-us", label: "Contact Us" },
    ],
  },
];

export default function TotalNavbar() {
  return <Navbar menus={menuConfig} />;
}
