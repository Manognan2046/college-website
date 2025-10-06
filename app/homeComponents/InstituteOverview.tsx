import React from "react";
import Image from "next/image";

import library from "@/app/assets/college/InstituteOverview/library.png";
import collegeBanner from "@/app/assets/college/InstituteOverview/college-banner.jpg";
import lushGreenCampus from "@/app/assets/college/InstituteOverview/lushGreenCampus.png";
import placements from "@/app/assets/college/InstituteOverview/placements.jpg";
import alumni from "@/app/assets/college/InstituteOverview/alumni.png";
import studentClubs from "@/app/assets/college/InstituteOverview/StudentClubs.png";
import eventsAndFests from "@/app/assets/college/InstituteOverview/eventsAndFests.jpg";

import ScrollFadeIn from "../animations/ScrollFadeIn";

const InstituteOverview = () => {
  return (
    <ScrollFadeIn>
      <div
        id="institute-overview"
        className="container grid grid-cols-1 grid-rows-8 space-x-3 space-y-2 mx-auto my-10 md:grid-cols-3 md:grid-rows-4 min-h-screen border-2 p-6"
      >
        <div className="col-span-1 md:col-span-3 text-4xl text-accent-content underline-offset-2">
          <h1 className="text-center">Institute Overview</h1>
        </div>

        <div className="overflow-hidden border-none rounded-2xl relative">
          <Image
            fill
            src={lushGreenCampus}
            alt="Lush Green Campus"
            className="ease-in-out hover:scale-120 transition-all duration-300 cursor-pointer"
          ></Image>
        </div>
        <div className="overflow-hidden border-none rounded-2xl  relative">
          <Image
            fill
            src={library}
            alt="Library"
            className="ease-in-out hover:scale-120 transition-all duration-300 cursor-pointer"
          ></Image>
        </div>
        <div className="overflow-hidden border-none rounded-2xl border-blue-300 relative">
          <Image
            fill
            src={placements}
            alt="Placements"
            className="ease-in-out hover:scale-120 transition-all duration-300 cursor-pointer"
          ></Image>
        </div>
        <div className="md:col-span-3 overflow-hidden border-none rounded-2xl  relative">
          <Image
            fill
            src={collegeBanner}
            alt="College Banner"
            className="ease-in-out hover:scale-108 transition-all duration-300 cursor-pointer"
          ></Image>
        </div>
        <div className="overflow-hidden border-none rounded-2xl  relative">
          <Image
            fill
            src={alumni}
            alt="Alumni"
            className="ease-in-out hover:scale-120 transition-all duration-300 cursor-pointer"
          ></Image>
        </div>
        <div className="overflow-hidden border-none rounded-2xl  relative">
          <Image
            fill
            src={studentClubs}
            alt="Student Clubs"
            className="ease-in-out hover:scale-120 transition-all duration-300 cursor-pointer"
          ></Image>
        </div>
        <div className="overflow-hidden border-none rounded-2xl  relative">
          <Image
            fill
            src={eventsAndFests}
            alt="Events And Fests"
            className="ease-in-out hover:scale-120 transition-all duration-300 cursor-pointer"
          ></Image>
        </div>
      </div>
    </ScrollFadeIn>
  );
};

export default InstituteOverview;
