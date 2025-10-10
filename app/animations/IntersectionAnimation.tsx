'use client';
import React from 'react'
import { useEffect,useRef } from 'react'

const IntersectionAnimation = ({children,duration=0.4,rem=false,animation}) => {
    const ref = useRef(null);

    useEffect(()=>{
        const observer = new IntersectionObserver(([entry])=>{
            if(entry.isIntersecting && ref.current){
                ref.current.classList.add(animation);
            }else if(rem){
                ref.current.classList.remove(animation);
            }
        },{threshold:duration})
        if(ref.current){observer.observe(ref.current)}
        return ()=>observer.disconnect();
    },[])

    return (
        <div ref={ref} className='opacity-0'>
            {children}
        </div>
    )
}

export default IntersectionAnimation