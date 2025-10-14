import { ArrowRight } from "lucide-react";
import { Button } from "./button";
import React from 'react'

const BlueButton = ({children,wfull='auto'}) => {
  return <Button variant={'outline'} className={`w-${wfull} mx-1 my-1 mb-5 md:mb-1 group bg-blue-400 cursor-pointer text-white hover:bg-blue-400 items-center justify-between`}><p className='group-hover:text-base-300'>{children}</p> <section className='group-hover:text-base-300 transition-all group-hover:translate-x-2 duration-300 ease-in-out'><ArrowRight size={20}/></section></Button>
}

export default BlueButton