"use client";
import React, { useLayoutEffect } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import BlueListItem from "@/components/ui/BlueListItem";
import BlueButton from "@/components/ui/BlueButton";
import Link from "next/link";

const fakeUpdates = [
  {
    id: "u1",
    title: "Admission Notice 2025",
    href: "/updatesPages/admission-2025",
  },
  {
    id: "u2",
    title: "Semester Exams Schedule",
    href: "/updatesPages/exam-schedule",
  },
  {
    id: "u3",
    title: "New Research Grant Awarded",
    href: "/updatesPages/research-grant",
  },
  {
    id: "u4",
    title: "Alumni Meet 2025",
    href: "/updatesPages/alumni-meet-2025",
  },
  {
    id: "u5",
    title: "Holiday Notice: Diwali",
    href: "/updatesPages/diwali-holiday",
  },
];

const fakeEvents = [
  {
    id: "e1",
    title: "Tech Symposium 2025",
    href: "/updatesPages/tech-symposium-2025",
  },
  {
    id: "e2",
    title: "Industrial Visit: ABC Corp",
    href: "/updatesPages/industrial-visit-abc",
  },
  {
    id: "e3",
    title: "Convocation Dates Announced",
    href: "/updatesPages/convocation-2025",
  },
];

const fakeResults = [
  {
    id: "r1",
    title: "B.Tech Sem I Results",
    href: "/updatesPages/btech-sem1-results",
  },
  {
    id: "r2",
    title: "M.Tech Project Results",
    href: "/updatesPages/mtech-project-results",
  },
  {
    id: "r3",
    title: "PhD Viva Results",
    href: "/updatesPages/phd-viva-results",
  },
];

export default function UpdatesContainer() {
  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".lists",
        { y: 80 },
        {
          y: 0,
          stagger: 0.1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".lists",
            start: "top 70%",
            toggleActions: "play none none reverse",
          },
        }
      );
    });

    return () => ctx.revert();
  }, []);

  return (
    <div className="m-5">
      <div className="container grid grid-cols-1 md:grid-cols-3 gap-6 mx-auto items-start">
        <Updates />
        <Events />
        <Results />
      </div>
    </div>
  );
}

export function Updates() {
  return (
    <div
      id="inner-updates-container-1"
      className="h-full lists item flex flex-col items-start bg-white dark:bg-slate-800 border-2 p-6 w-full"
    >
      <div className="h-full w-full">
        <h1 className="text-3xl text-balance font-bold mx-0 text-gray-500 text-left">
          Updates
        </h1>
        <div className="w-full max-w-full h-0.5 bg-black my-2" />
        <ul className="w-full min-h-60 max-h-100 overflow-hidden my-5 mx-0 space-y-2">
          {fakeUpdates.map((u) => (
            <BlueListItem key={u.id} href={u.href} name={u.title} />
          ))}
        </ul>
      </div>
      <Link href="/updatesPages/updates" className="w-full">
        <BlueButton>Check All Updates</BlueButton>
      </Link>
    </div>
  );
}

function Events() {
  return (
    <div
      id="inner-updates-container-2"
      className=" lists item flex flex-col items-start bg-white dark:bg-slate-800 border-2 p-6 w-full"
    >
      <div className="h-full w-full">
        <h1 className="text-3xl text-balance font-bold mx-0 text-gray-500 text-left">
          Forth Coming Events
        </h1>
        <div className="w-full max-w-full h-0.5 bg-black my-2" />
        <ul className="w-full min-h-60 max-h-100 overflow-hidden my-5 mx-0 space-y-2">
          {fakeEvents.map((e) => (
            <BlueListItem key={e.id} href={e.href} name={e.title} />
          ))}
        </ul>
        <Link href="/updatesPages/forth-Coming-Events" className="w-full">
          <BlueButton>Check All Information about Upcoming Events</BlueButton>
        </Link>
      </div>
    </div>
  );
}

function Results() {
  return (
    <div
      id="inner-updates-container-3"
      className=" lists item flex flex-col items-start bg-white dark:bg-slate-800 border-2 p-6 w-full"
    >
      <div className="h-full w-full">
        <h1 className="text-3xl text-balance font-bold mx-0 text-gray-500 text-left">
          Results
        </h1>
        <div className="w-full max-w-full h-0.5 bg-black my-2" />
        <ul className="w-full min-h-60 max-h-100 overflow-hidden my-5 mx-0 space-y-2">
          {fakeResults.map((r) => (
            <BlueListItem key={r.id} href={r.href} name={r.title} />
          ))}
        </ul>
        <Link href="/updatesPages/results" className="w-full">
          <BlueButton>View All Information on Results</BlueButton>
        </Link>
      </div>
    </div>
  );
}
