"use client";
import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import InsCarousel from "@/components/Carousel/InsCarousel";
import InsCard from "./InstituteOverviewCards/InsCard";
import ScrollTrigger from "gsap/ScrollTrigger";

const myarr = [1, 2, 3, 5, 6, 7];
const InstituteOverview = () => {
  const mobileRef = useRef<HTMLDivElement | null>(null);
  const mdRef = useRef<HTMLDivElement | null>(null);
  const lgRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      if (mobileRef.current) {
        const items = gsap.utils.toArray(
          mobileRef.current.children
        ) as HTMLElement[];
        items.forEach((item, i) => {
          gsap.fromTo(
            item,
            { autoAlpha: 0, y: 20 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.6,
              stagger:0.1,
              ease: "power2.out",
              scrollTrigger: {
                trigger: item,
                start: "top 65%",
                toggleActions: "play none none reverse",
              },
            }
          );
        });
      }

      if (mdRef.current) {
        const items = gsap.utils.toArray(
          mdRef.current.children
        ) as HTMLElement[];
        items.forEach((item) => {
          gsap.fromTo(
            item,
            { autoAlpha: 0, y: 20 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.6,
              stagger: 0.1,
              ease: "power2.out",
              scrollTrigger: {
                trigger: item,
                start: "top 65%",
                toggleActions: "play none none reverse",
              },
            }
          );
        });
      }

      if (lgRef.current) {
        const items = gsap.utils.toArray(
          lgRef.current.children
        ) as HTMLElement[];
        items.forEach((item) => {
          gsap.fromTo(
            item,
            { autoAlpha: 0, y: 50 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 1.0,
              ease: "power2.out",
              scrollTrigger: {
                trigger: item,
                start: "top 60%",
                toggleActions: "play none none reverse",
              },
            }
          );
        });
      }
    });

    return () => ctx.revert();
  }, []);

  return (
    <div id="institute-overview">
      {/* Mobile view of grid */}
      <div
        ref={mobileRef}
        className="md:hidden grid grid-cols-1 w-full grid-rows-3  my-10"
      >
        <InsCard addTransition={false} cardNo={10} />

        <div className="mx-auto">
          <InsCarousel autoPlay={true} autoPlayDuration={5000}>
            {myarr.map((i) => {
              return <InsCard addTransition={false} key={i} cardNo={i} />;
            })}
          </InsCarousel>
        </div>

        <InsCard addTransition={false} cardNo={11} />

        <div id="EducationAtUCEOU">
          <InsCard addTransition={false} cardNo={12} />
        </div>
      </div>

      {/*Medium Screen View*/}
      <div
        ref={mdRef}
        className="hidden md:grid md:my-2 md:grid-cols-3 md:gap-2 lg:hidden"
      >
        <div className="">
          <InsCard addTransition={true} cardNo={1} />
        </div>
        <div className="col-span-2 row-span-2">
          <InsCard addTransition={true} cardNo={10} />
        </div>
        <div className="">
          <InsCard addTransition={true} cardNo={3} />
        </div>
        <div className="row-span-2 col-span-2">
          <InsCard addTransition={true} cardNo={11} />
        </div>
        <InsCard addTransition={true} cardNo={5} />
        <InsCard addTransition={true} cardNo={7} />
        <div className="my-auto">
          <InsCard addTransition={true} cardNo={2} />
        </div>
        <div id="EducationAtUCEOU" className="col-span-2 row-span-2">
          <InsCard addTransition={true} cardNo={12} />
        </div>
        <InsCard addTransition={true} cardNo={6} />
      </div>

      {/* Larger Screen View */}
      <div
        ref={lgRef}
        className="hidden md:hidden lg:grid lg:grid-cols-4 lg:my-6 lg:gap-y-2 lg:gap-x-2"
      >
        <div className="my-auto">
          <InsCard addTransition={true} cardNo={1} />
        </div>
        <div className="col-span-2">
          <InsCard addTransition={true} cardNo={10} />
        </div>
        <div className="my-auto">
          <InsCard addTransition={true} cardNo={3} />
        </div>
        <div className="col-span-2">
          <InsCard addTransition={true} cardNo={11} />
        </div>
        <div className="my-auto">
          <InsCard addTransition={true} cardNo={5} />
        </div>
        <div className="my-auto">
          <InsCard addTransition={true} cardNo={7} />
        </div>
        <div className="my-auto">
          <InsCard addTransition={true} cardNo={2} />
        </div>
        <div className="my-auto">
          <InsCard addTransition={true} cardNo={6} />
        </div>
        <div id="EducationAtUCEOU" className="col-span-2">
          <InsCard addTransition={true} cardNo={12} />
        </div>
      </div>
    </div>
  );
};

export default InstituteOverview;
