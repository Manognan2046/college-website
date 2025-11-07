import React from "react";
import Image from "next/image";
import library from "@/app/assets/college/InstituteOverview/library.png";
import collegeBanner from "@/app/assets/college/InstituteOverview/college-banner.jpg";
import lushGreenCampus from "@/app/assets/college/InstituteOverview/lushGreenCampus.png";
import placements from "@/app/assets/college/InstituteOverview/placements.png";
import alumni from "@/app/assets/college/InstituteOverview/alumni.png";
import studentClubs from "@/app/assets/college/InstituteOverview/StudentClubs.png";
import eventsAndFests from "@/app/assets/college/InstituteOverview/eventsAndFests.jpg";
import BlueButton from "@/components/ui/BlueButton";

const InsCard = ({
  cardNo,
  addTransition,
}: {
  cardNo: number;
  addTransition: boolean;
}) => {
  let mysrc = lushGreenCampus;
  let myalt = "Lush Green Campus";
  if (cardNo === 2) {
    mysrc = library;
    myalt = "Library";
  }
  if (cardNo === 3) {
    mysrc = placements;
    myalt = "Placements";
  }
  if (cardNo === 4) {
    mysrc = collegeBanner;
    myalt = "College Banner";
  }
  if (cardNo === 5) {
    mysrc = alumni;
    myalt = "Alumni Network";
  }
  if (cardNo === 6) {
    mysrc = studentClubs;
    myalt = "Student Clubs";
  }
  if (cardNo === 7) {
    mysrc = eventsAndFests;
    myalt = "Events and Fests";
  }

  if (cardNo === 10) {
    return (
      <div>
        <div
          id="InstituteOverviewTitleCard"
          className="px-6 py-4 border border-gray-200 border-b-0"
        >
          <h1 className="text-3xl text-gray-500">
            Institute <strong className="text-blue-400">Overview</strong>
          </h1>
          <div className="hidden" />
          <p className="mx-1">
            The University College of Engineering (UCE) has the distinction of
            being the oldest and the biggest among the Engineering Colleges of
            the erstwhile State of Andhra Pradesh. Established in the year 1929,
            eleven years after the formation of Osmania University. It was the
            6th Engineering College to be established in the whole of British
            India. The College moved to its present permanent building in the
            year 1947. Today it is the biggest among the campus colleges of
            Osmania University. The Golden Jubilee of the College was celebrated
            in 1979, the Diamond Jubilee in 1989 and the Platinum Jubilee in
            2004. The College was declared autonomous by the University in 1994
            and by UGC in 2010.
          </p>
        </div>
        <BlueButton>Learn More</BlueButton>
      </div>
    );
  }

  if (cardNo === 11) {
    return (
      <div>
        <div
          id="KeyAspects"
          className="px-6 py-4 md:mt-2 border border-gray-200 border-b-0"
        >
          <h1 className="text-3xl text-gray-500">
            <strong className="text-blue-400">Key</strong> Aspects
          </h1>
          <div className="hidden" />
          <p className="mx-1">
            The University College of Engineering (UCE) has the distinction of
            being the oldest and the biggest among the Engineering Colleges of
            the erstwhile State of Andhra Pradesh. Established in the year 1929,
            eleven years after the formation of Osmania University. It was the
            6th Engineering College to be established in the whole of British
            India. The College moved to its present permanent building in the
            year 1947. Today it is the biggest among the campus colleges of
            Osmania University. The Golden Jubilee of the College was celebrated
            in 1979, the Diamond Jubilee in 1989 and the Platinum Jubilee in
            2004. The College was declared autonomous by the University in 1994
            and by UGC in 2010.
          </p>
        </div>
        <BlueButton>Learn More</BlueButton>
      </div>
    );
  }

  if (cardNo === 12) {
    return (
      <div>
        <div
          id="InsEducation"
          className="px-6 py-4 border border-gray-200 border-b-0"
        >
          <h1 className="text-3xl text-gray-500">
            Education at <strong className="text-blue-400">UCEOU</strong>
          </h1>
          <div className="hidden" />
          <p className="mx-1">
            The University College of Engineering (UCE) has the distinction of
            being the oldest and the biggest among the Engineering Colleges of
            the erstwhile State of Andhra Pradesh. Established in the year 1929,
            eleven years after the formation of Osmania University. It was the
            6th Engineering College to be established in the whole of British
            India. The College moved to its present permanent building in the
            year 1947. Today it is the biggest among the campus colleges of
            Osmania University. The Golden Jubilee of the College was celebrated
            in 1979, the Diamond Jubilee in 1989 and the Platinum Jubilee in
            2004. The College was declared autonomous by the University in 1994
            and by UGC in 2010.
          </p>
        </div>
        <BlueButton>Learn More</BlueButton>
      </div>
    );
  }

  return (
    <Image
      src={mysrc}
      alt={myalt}
      className={
        "INSCard object-fit ease-in-out  transition-all duration-300 cursor-pointer border-none w-full h-auto"
      }
    />
  );
};

export default InsCard;
