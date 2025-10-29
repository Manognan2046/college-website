"use client";

import React, { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function AboutUs() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.from(".about-title", {
        y: -20,
        opacity: 0,
        duration: 0.6,
        ease: "power2.out",
      });

      gsap.fromTo(
        ".about-body",
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".about-body",
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      );
    });

    return () => ctx.revert();
  }, []);

  return (
    <div id="about-us" className="m-2 mt-0 bg-blue-300 p-4 md:p-6 lg:p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="about-title text-black font-bold text-2xl md:text-3xl lg:text-4xl mb-3">
          About Us
        </h1>

        <div className="h-px bg-black/20 mb-4" />

        <div className="about-body text-black text-sm md:text-base lg:text-lg leading-relaxed">
          <p>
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
            and by UGC in 2010.The University’s accreditation by NAAC with A+
            grade and Category-I graded autonomy by UGC are applicable to the
            College. The institution has received ISO 9001:2015, 14001: 2015 and
            50001: 2018 certification in 2023. The College has received the
            Technical Education Quality Improvement Program (TEQIP-I, II and
            III) projects worth of Rs. 40.00 Cr. from Government of India and
            successfully completed. The college has established three centers of
            excellences namely, Centre Product Design, Development and Additive
            Manufacturing (CPDDAM), Cyber Security and Cyber Law, Artificial
            Intelligence and Machine learning has signed MoUs with industries
            and foreign Universities.
          </p>
        </div>
      </div>
    </div>
  );
}
