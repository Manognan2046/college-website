import React from "react";
import Image from "next/image";
import InsCarousel from "@/components/Carousel/InsCarousel";
import InsCard from "./InstituteOverviewCards/InsCard";
import ScrollFadeIn from "@/app/animations/ScrollFadeIn";

const myarr = [1,2,3,5,6,7]
const InstituteOverview = () => {
  return (
    <div id="institute-overview">
      {/* Mobile view of grid */}
      <div className='md:hidden grid grid-cols-1 w-full grid-rows-3  my-10'>
        <ScrollFadeIn><InsCard cardNo={10}/></ScrollFadeIn>
        <div className='mx-auto'><ScrollFadeIn>
          <InsCarousel autoPlay={true} autoPlayDuration={5000}>
            {myarr.map((i)=>{
              return <InsCard key={i} cardNo={i}/>
            })}
          </InsCarousel></ScrollFadeIn>
        </div>
        <ScrollFadeIn><InsCard cardNo={11}/></ScrollFadeIn>
        <ScrollFadeIn><InsCard cardNo={12}/></ScrollFadeIn>
      </div>

      {/*Medium Screen View*/}
      <div className="hidden md:grid md:my-2 md:grid-cols-3 md:gap-2 lg:hidden">
            <div className=""><ScrollFadeIn><InsCard cardNo={1}/></ScrollFadeIn></div>
            <div className="col-span-2 row-span-2"><ScrollFadeIn><InsCard cardNo={10}/></ScrollFadeIn></div>
            <div className=""><ScrollFadeIn><InsCard cardNo={3}/></ScrollFadeIn></div>
            <div className="row-span-2 col-span-2"><ScrollFadeIn><InsCard cardNo={11}/></ScrollFadeIn></div>
            <ScrollFadeIn><InsCard cardNo={5}/></ScrollFadeIn>
            <ScrollFadeIn><InsCard cardNo={7}/></ScrollFadeIn>
            <div className="my-auto"><ScrollFadeIn><InsCard cardNo={2}/></ScrollFadeIn></div>
            <div className="col-span-2 row-span-2"><ScrollFadeIn><InsCard cardNo={12}/></ScrollFadeIn></div>
            <ScrollFadeIn><InsCard cardNo={6}/></ScrollFadeIn>
      </div>

      {/* Larger Screen View */}
      <div className="hidden md:hidden lg:grid lg:grid-cols-4 lg:my-6 lg:gap-y-2 lg:gap-x-2">
            <div className="my-auto"><ScrollFadeIn><InsCard cardNo={1}/></ScrollFadeIn></div>
            <div className="col-span-2"><ScrollFadeIn><InsCard cardNo={10}/></ScrollFadeIn></div>
            <div className="my-auto"><ScrollFadeIn><InsCard cardNo={3}/></ScrollFadeIn></div>
            <div className="col-span-2"><ScrollFadeIn><InsCard cardNo={11}/></ScrollFadeIn></div>
            <div className="my-auto"><ScrollFadeIn><InsCard cardNo={5}/></ScrollFadeIn></div>
            <div className="my-auto"><ScrollFadeIn><InsCard cardNo={7}/></ScrollFadeIn></div>
            <div className="my-auto"><ScrollFadeIn><InsCard cardNo={2}/></ScrollFadeIn></div>
            <div className="my-auto"><ScrollFadeIn><InsCard cardNo={6}/></ScrollFadeIn></div>
            <div className="col-span-2"><ScrollFadeIn><InsCard cardNo={12}/></ScrollFadeIn></div>
      </div>
    </div>
  )
};

export default InstituteOverview;
