'use client';
import React from 'react'
import BlueButton from '@/components/ui/BlueButton'
import BlueListItem from '@/components/ui/BlueListItem'
import IntersectionAnimation from '@/app/animations/IntersectionAnimation'
import Link from 'next/link'

import {useRef,useLayoutEffect} from 'react'

const UpdatesContainer = () => {

    const l1ref = useRef(null);
    const l2ref = useRef(null);
    const l3ref = useRef(null);

    useLayoutEffect(()=>{
        const syncHeights = ()=>{
            if(l1ref.current && l2ref.current && l3ref.current){
                const h1 = l1ref.current.offsetHeight;
                const h2 = l2ref.current.offsetHeight;
                const h3 = l3ref.current.offsetHeight;

                let maxHeight = h1;

                if(h2>maxHeight){
                    maxHeight=h2;
                }
                
                if(h3>maxHeight){
                    maxHeight=h3;
                }
                console.log(maxHeight)
                l1ref.current.style.height = `${maxHeight}px`;
                l2ref.current.style.height = `${maxHeight}px`;
                l3ref.current.style.height = `${maxHeight}px`;
            }
        }

        syncHeights();

        window.addEventListener('resize', syncHeights);

        return () => {
            window.removeEventListener('resize', syncHeights);
        };
    },[])

  return (
    <div className='container grid my-20 grid-cols-1 md:grid-cols-3 mx-auto'>
        <IntersectionAnimation animation='animate-fadein' ><div id='inner-updates-container-1' className='my-auto mx-auto'>
            <h1 className='text-3xl text-balance font-bold mx-2 text-gray-500'>Updates</h1>
            <div className='max-w-full mx-2 h-0.5 bg-black my-2'/>
            <ul ref={l1ref} className='min-h-60 max-h-100 overflow-hidden my-5 border-hidden mx-2'>
                <BlueListItem href={'https://www.google.com'} name={'Google'}/>
                <BlueListItem href={'https://www.youtube.com'} name={'Youtube'}/>
                <BlueListItem href={'https://www.facebook.com'} name={'Facebook'}/>
                <BlueListItem href={'https://www.instagram.com'} name={'Instagram'}/>
                <BlueListItem href={'https://www.zoom.com'} name={'Zoom'}/>
            </ul>
            <Link className='mx-2' href='/updatesPages/updates'><BlueButton wfull={'full'}>Check All Updates</BlueButton></Link>
        </div></IntersectionAnimation>
        <IntersectionAnimation animation='animate-fadein' ><div id='inner-updates-container-2' className='my-auto mx-auto'>
            <h1 className='text-3xl text-balance font-bold mx-2 text-gray-500'>Forth Coming Events</h1>
            <div className='max-w-full mx-2 h-0.5 bg-black my-2'/>
            <ul ref={l2ref} className='min-h-60 max-h-100 overflow-hidden my-5 border-hidden mx-2'>
                <BlueListItem href={'https://www.google.com'} name={'Google'}/>
                <BlueListItem href={'https://www.youtube.com'} name={'Youtube'}/>
                <BlueListItem href={'https://www.facebook.com'} name={'Facebook'}/>
                <BlueListItem href={'https://www.instagram.com'} name={'Instagram'}/>
                <BlueListItem href={'https://www.zoom.com'} name={'Zoom'}/>
                <BlueListItem href={'https://www.twitter.com'} name={'Twitter'}/>
                <BlueListItem href={'https://www.linkedin.com'} name={'LinkedIn'}/>
                <BlueListItem href={'https://www.linkedin.com'} name={'LinkedIn'}/>
                <BlueListItem href={'https://www.linkedin.com'} name={'LinkedIn'}/>
                <BlueListItem href={'https://www.linkedin.com'} name={'LinkedIn'}/>
                <BlueListItem href={'https://www.linkedin.com'} name={'LinkedIn'}/>
            </ul>
            <Link className='mx-2' href='/updatesPages/forth-Coming-Events'><BlueButton wfull='full'>Check All Information about Upcoming Events</BlueButton></Link>
        </div></IntersectionAnimation>
        <IntersectionAnimation animation='animate-fadein' ><div id='inner-updates-container-3' className='my-auto mx-auto'>
            <h1 className='text-3xl text-balance font-bold mx-2 text-gray-500'>Results</h1>
            <div className='max-w-full mx-2 h-0.5 bg-black my-2'/>
            <ul ref={l3ref} className='min-h-60 max-h-100 overflow-hidden my-5 border-hidden  mx-2'>
                <BlueListItem href={'https://www.google.com'} name={'Google'}/>
                <BlueListItem href={'https://www.youtube.com'} name={'Youtube'}/>
                <BlueListItem href={'https://www.facebook.com'} name={'Facebook'}/>
                <BlueListItem href={'https://www.instagram.com'} name={'Instagram'}/>
                <BlueListItem href={'https://www.zoom.com'} name={'Zoom'}/>
                <BlueListItem href={'https://www.twitter.com'} name={'Twitter'}/>
                <BlueListItem href={'https://www.linkedin.com'} name={'LinkedIn'}/>
                <BlueListItem href={'https://www.linkedin.com'} name={'LinkedIn'}/>
                <BlueListItem href={'https://www.linkedin.com'} name={'LinkedIn'}/>
                <BlueListItem href={'https://www.linkedin.com'} name={'LinkedIn'}/>
                <BlueListItem href={'https://www.linkedin.com'} name={'LinkedIn'}/>
                <BlueListItem href={'https://www.linkedin.com'} name={'LinkedIn'}/>
                <BlueListItem href={'https://www.linkedin.com'} name={'LinkedIn'}/>
            </ul>
            <Link className='mx-2' href='/updatesPages/results'><BlueButton wfull='full'>View All Information on Results</BlueButton></Link>
        </div></IntersectionAnimation>
        
    </div>
  )
}

export default UpdatesContainer