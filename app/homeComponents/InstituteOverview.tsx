import React from "react";
import Image from "next/image";
import InsCarousel from "@/components/Carousel/InsCarousel";
import InsCard from "./InstituteOverviewCards/InsCard";
import ScrollFadeIn from "../animations/ScrollFadeIn";

const myarr = [1,2,3,5,6,7]
const InstituteOverview = () => {
  return (
    <div>
      {/* Mobile view of grid */}
      <div className='md:hidden grid grid-cols-1 grid-rows-3 my-10'>
        <InsCard cardNo={10}/>
        <div className='mx-auto'>
          <InsCarousel autoPlay={true} autoPlayDuration={5000}>
            {myarr.map((i)=>{
              return <InsCard key={i} cardNo={i}/>
            })}
          </InsCarousel>
        </div>
        <InsCard cardNo={11}/>
      </div>


    </div>
  )
};

export default InstituteOverview;
