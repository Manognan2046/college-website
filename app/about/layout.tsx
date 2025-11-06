import "../globals.css";
import MyFooter from "../../components/MyFooter";
import SolidNavbar from "@/components/Navbar/SolidNavbar";

export default function SectionLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <SolidNavbar />
      {children}
      <MyFooter />
    </>
  );
}
