import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "../globals.css";
import TotalNavbar from "@/components/Navbar/SolidNavbar";
import MyFooter from "@/components/MyFooter";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "UCEOU - University College of Engineering, Osmania University",
  description:
    "Official website of University College of Engineering, Osmania University",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <header>
        <TotalNavbar />
      </header>
      <main>{children}</main>
      <footer>
        <MyFooter />
      </footer>
    </>
  );
}
