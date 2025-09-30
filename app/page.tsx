import Image from "next/image";
import { SiteNavbar } from "@/components/SiteNavbar";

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
          <SiteNavbar />
        </div>
      </div>

      {/* Additional Content Section */}
      <div className="flex-1 bg-background p-8">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold text-center mb-8">
            Why Choose Us?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6 rounded-lg border">
              <h3 className="text-xl font-semibold mb-4">
                Academic Excellence
              </h3>
              <p className="text-muted-foreground">
                Our rigorous academic programs are designed to challenge and
                inspire students to achieve their full potential.
              </p>
            </div>
            <div className="text-center p-6 rounded-lg border">
              <h3 className="text-xl font-semibold mb-4">Expert Faculty</h3>
              <p className="text-muted-foreground">
                Learn from distinguished professors and industry experts who
                bring real-world experience to the classroom.
              </p>
            </div>
            <div className="text-center p-6 rounded-lg border">
              <h3 className="text-xl font-semibold mb-4">Modern Facilities</h3>
              <p className="text-muted-foreground">
                Study in state-of-the-art facilities with cutting-edge
                technology and resources for optimal learning.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
