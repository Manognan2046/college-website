"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import InsCard from "./InstituteOverviewCards/InsCard";
import ScrollTrigger from "gsap/ScrollTrigger";

const myarr = [1, 2, 3, 5, 6, 7];

const InstituteOverview = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      if (!containerRef.current) return;
      const items = gsap.utils.toArray(
        containerRef.current.querySelectorAll(".ins-item")
      ) as HTMLElement[];

      gsap.fromTo(
        items,
        { autoAlpha: 0, y: 30 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.12,
          ease: "power2.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div id="institute-overview" className="m-2">
      <div
        ref={containerRef}
        className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-2 my-6 w-full"
      >
        {/* Mobile-only carousel (shows full width on small screens)
        <div className="md:hidden w-full ins-item">
          <InsCarousel autoPlay={true} autoPlayDuration={5000}>
            {myarr.map((i) => (
              <InsCard addTransition={false} key={i} cardNo={i} />
            ))}
          </InsCarousel>
        </div> */}

        <div className="ins-item md:col-span-1 lg:col-span-1">
          <InsCard addTransition={true} cardNo={1} />
        </div>

        <div className="ins-item md:col-span-2 lg:col-span-2">
          <InsCard addTransition={true} cardNo={10} />
        </div>

        <div className="ins-item md:col-span-1 lg:col-span-1">
          <InsCard addTransition={true} cardNo={3} />
        </div>

        <div className="ins-item md:col-span-2 lg:col-span-2">
          <InsCard addTransition={true} cardNo={11} />
        </div>

        <div className="ins-item">
          <InsCard addTransition={true} cardNo={5} />
        </div>

        <div className="ins-item">
          <InsCard addTransition={true} cardNo={7} />
        </div>

        <div className="ins-item">
          <InsCard addTransition={true} cardNo={2} />
        </div>

        <div className="ins-item lg:col-span-2">
          <InsCard addTransition={true} cardNo={12} />
        </div>

        <div className="ins-item">
          <InsCard addTransition={true} cardNo={6} />
        </div>
      </div>
    </div>
  );
};

export default InstituteOverview;
