import "../globals.css";
import MyFooter from "../../components/MyFooter";
import SolidNavbar from "@/components/Navbar/SolidNavbar";
import HideOnDepartments from "@/components/Navbar/HideOnDepartments";

export default function SectionLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <HideOnDepartments>
        <SolidNavbar />
      </HideOnDepartments>
      {children}
      <MyFooter />
    </>
  );
}
