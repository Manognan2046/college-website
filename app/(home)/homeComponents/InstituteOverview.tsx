import React from "react";
import Image from "next/image";
import InsCarousel from "@/components/Carousel/InsCarousel";
import InsCard from "./InstituteOverviewCards/InsCard";
import IntersectionAnimation from "@/app/animations/IntersectionAnimation";

const myarr = [1,2,3,5,6,7]
const InstituteOverview = () => {
  return (
    <div id="institute-overview">
      {/* Mobile view of grid */}
      <div className='md:hidden grid grid-cols-1 w-full grid-rows-3  my-10'>
        <IntersectionAnimation animation='animate-fadein' ><InsCard addTransition={false} cardNo={10}/></IntersectionAnimation>
        <div className='mx-auto'><IntersectionAnimation animation='animate-fadein' >
          <InsCarousel autoPlay={true} autoPlayDuration={5000}>
            {myarr.map((i)=>{
              return <InsCard addTransition={false} key={i} cardNo={i}/>
            })}
          </InsCarousel></IntersectionAnimation>
        </div>
        <IntersectionAnimation animation='animate-fadein' ><InsCard addTransition={false} cardNo={11}/></IntersectionAnimation>
        <div id="EducationAtUCEOU"><IntersectionAnimation animation='animate-fadein' ><InsCard addTransition={false} cardNo={12}/></IntersectionAnimation></div>
      </div>

      {/*Medium Screen View*/}
      <div className="hidden md:grid md:my-2 md:grid-cols-3 md:gap-2 lg:hidden">
            <div className=""><IntersectionAnimation animation='animate-fadein' ><InsCard addTransition={true} cardNo={1}/></IntersectionAnimation></div>
            <div className="col-span-2 row-span-2"><IntersectionAnimation animation='animate-fadein' ><InsCard addTransition={true} cardNo={10}/></IntersectionAnimation></div>
            <div className=""><IntersectionAnimation animation='animate-fadein' ><InsCard addTransition={true} cardNo={3}/></IntersectionAnimation></div>
            <div className="row-span-2 col-span-2"><IntersectionAnimation animation='animate-fadein' ><InsCard addTransition={true} cardNo={11}/></IntersectionAnimation></div>
            <IntersectionAnimation animation='animate-fadein' ><InsCard addTransition={true} cardNo={5}/></IntersectionAnimation>
            <IntersectionAnimation animation='animate-fadein' ><InsCard addTransition={true} cardNo={7}/></IntersectionAnimation>
            <div className="my-auto"><IntersectionAnimation animation='animate-fadein' ><InsCard addTransition={true} cardNo={2}/></IntersectionAnimation></div>
            <div id="EducationAtUCEOU" className="col-span-2 row-span-2"><IntersectionAnimation animation='animate-fadein' ><InsCard addTransition={true} cardNo={12}/></IntersectionAnimation></div>
            <IntersectionAnimation animation='animate-fadein' ><InsCard addTransition={true} cardNo={6}/></IntersectionAnimation>
      </div>

      {/* Larger Screen View */}
      <div className="hidden md:hidden lg:grid lg:grid-cols-4 lg:my-6 lg:gap-y-2 lg:gap-x-2">
            <div className="my-auto"><IntersectionAnimation animation='animate-fadein' ><InsCard addTransition={true} cardNo={1}/></IntersectionAnimation></div>
            <div className="col-span-2"><IntersectionAnimation animation='animate-fadein' ><InsCard addTransition={true} cardNo={10}/></IntersectionAnimation></div>
            <div className="my-auto"><IntersectionAnimation animation='animate-fadein' ><InsCard addTransition={true} cardNo={3}/></IntersectionAnimation></div>
            <div className="col-span-2"><IntersectionAnimation animation='animate-fadein' ><InsCard addTransition={true} cardNo={11}/></IntersectionAnimation></div>
            <div className="my-auto"><IntersectionAnimation animation='animate-fadein' ><InsCard addTransition={true} cardNo={5}/></IntersectionAnimation></div>
            <div className="my-auto"><IntersectionAnimation animation='animate-fadein' ><InsCard addTransition={true} cardNo={7}/></IntersectionAnimation></div>
            <div className="my-auto"><IntersectionAnimation animation='animate-fadein' ><InsCard addTransition={true} cardNo={2}/></IntersectionAnimation></div>
            <div className="my-auto"><IntersectionAnimation animation='animate-fadein' ><InsCard addTransition={true} cardNo={6}/></IntersectionAnimation></div>
            <div id="EducationAtUCEOU" className="col-span-2"><IntersectionAnimation animation='animate-fadein' ><InsCard addTransition={true} cardNo={12}/></IntersectionAnimation></div>
      </div>
    </div>
  )
};

export default InstituteOverview;
