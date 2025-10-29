"use client";
import React, { useLayoutEffect } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import BlueButton from "@/components/ui/BlueButton";
import BlueListItem from "@/components/ui/BlueListItem";
import Link from "next/link";

const UpdatesContainer = () => {
  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".lists",
        { y: 80 },
        {
          y: 0,
          stagger:0.1,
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
    <div className="container grid my-20 grid-cols-1 md:grid-cols-3 gap-6 mx-auto items-start">
      <Updates />
      <Events />
      <Results />
    </div>
  );
};

export function Updates() {
  return (
    <div
      id="inner-updates-container-1"
      className="lists item flex flex-col items-start bg-white dark:bg-slate-800 rounded-lg shadow-md p-6 w-full"
    >
      <h1 className="text-3xl text-balance font-bold mx-0 text-gray-500 text-left">
        Updates
      </h1>
      <div className="w-full max-w-full h-0.5 bg-black my-2" />
      <ul className="w-full min-h-60 max-h-100 overflow-hidden my-5 mx-0 space-y-2">
        <BlueListItem href={"https://www.google.com"} name={"Google"} />
        <BlueListItem href={"https://www.youtube.com"} name={"Youtube"} />
        <BlueListItem href={"https://www.facebook.com"} name={"Facebook"} />
        <BlueListItem href={"https://www.instagram.com"} name={"Instagram"} />
        <BlueListItem href={"https://www.zoom.com"} name={"Zoom"} />
      </ul>
      <Link href="/updatesPages/updates" className="w-full">
        <BlueButton wfull={"full"}>Check All Updates</BlueButton>
      </Link>
    </div>
  );
}

export function Events() {
  return (
    <div
      id="inner-updates-container-2"
      className="lists item flex flex-col items-start bg-white dark:bg-slate-800 rounded-lg shadow-md p-6 w-full"
    >
      <h1 className="text-3xl text-balance font-bold mx-0 text-gray-500 text-left">
        Forth Coming Events
      </h1>
      <div className="w-full max-w-full h-0.5 bg-black my-2" />
      <ul className="w-full min-h-60 max-h-100 overflow-hidden my-5 mx-0 space-y-2">
        <BlueListItem href={"https://www.google.com"} name={"Google"} />
        <BlueListItem href={"https://www.youtube.com"} name={"Youtube"} />
        <BlueListItem href={"https://www.facebook.com"} name={"Facebook"} />
        <BlueListItem href={"https://www.instagram.com"} name={"Instagram"} />
        <BlueListItem href={"https://www.zoom.com"} name={"Zoom"} />
        <BlueListItem href={"https://www.twitter.com"} name={"Twitter"} />
        <BlueListItem href={"https://www.linkedin.com"} name={"LinkedIn"} />
        <BlueListItem href={"https://www.linkedin.com"} name={"LinkedIn"} />
        <BlueListItem href={"https://www.linkedin.com"} name={"LinkedIn"} />
        <BlueListItem href={"https://www.linkedin.com"} name={"LinkedIn"} />
        <BlueListItem href={"https://www.linkedin.com"} name={"LinkedIn"} />
      </ul>
      <Link href="/updatesPages/forth-Coming-Events" className="w-full">
        <BlueButton wfull="full">
          Check All Information about Upcoming Events
        </BlueButton>
      </Link>
    </div>
  );
}

export function Results() {
  return (
    <div
      id="inner-updates-container-3"
      className="lists item flex flex-col items-start bg-white dark:bg-slate-800 rounded-lg shadow-md p-6 w-full"
    >
      <h1 className="text-3xl text-balance font-bold mx-0 text-gray-500 text-left">
        Results
      </h1>
      <div className="w-full max-w-full h-0.5 bg-black my-2" />
      <ul className="w-full min-h-60 max-h-100 overflow-hidden my-5 mx-0 space-y-2">
        <BlueListItem href={"https://www.google.com"} name={"Google"} />
        <BlueListItem href={"https://www.youtube.com"} name={"Youtube"} />
        <BlueListItem href={"https://www.facebook.com"} name={"Facebook"} />
        <BlueListItem href={"https://www.instagram.com"} name={"Instagram"} />
        <BlueListItem href={"https://www.zoom.com"} name={"Zoom"} />
        <BlueListItem href={"https://www.twitter.com"} name={"Twitter"} />
        <BlueListItem href={"https://www.linkedin.com"} name={"LinkedIn"} />
        <BlueListItem href={"https://www.linkedin.com"} name={"LinkedIn"} />
        <BlueListItem href={"https://www.linkedin.com"} name={"LinkedIn"} />
        <BlueListItem href={"https://www.linkedin.com"} name={"LinkedIn"} />
        <BlueListItem href={"https://www.linkedin.com"} name={"LinkedIn"} />
        <BlueListItem href={"https://www.linkedin.com"} name={"LinkedIn"} />
        <BlueListItem href={"https://www.linkedin.com"} name={"LinkedIn"} />
      </ul>
      <Link href="/updatesPages/results" className="w-full">
        <BlueButton wfull="full">View All Information on Results</BlueButton>
      </Link>
    </div>
  );
}

export default UpdatesContainer;
