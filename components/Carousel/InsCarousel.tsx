'use client';
import { ChevronLeft , ChevronRight} from "lucide-react"
import { useState } from "react";

export default function InsCarousel({children:slides}) {
    const [curr,setCurr] = useState(0);

    const prev = ()=>
        setCurr((curr)=>(curr === 0 ? slides.length-1:curr-1))
    const next = ()=>setCurr((curr)=>(curr === slides.length-1 ? 0:curr+1))
    return (
        <div className="overflow-hidden relative">
            <div className="flex">
                {slides}
            </div>
            <div className="absolute inset-0 flex items-center justify-between p-4">
                <button className="p-1 rounded-full shadow text-shadow-gray-800"><ChevronLeft size={40}/></button>
                <button className="p-1 rounded-full shadow text-shadow-gray-800"><ChevronRight size={40}/></button>
            </div>
        </div>
    )
}