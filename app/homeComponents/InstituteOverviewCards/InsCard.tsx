import React from 'react'
import Image from 'next/image'
import library from '@/app/assets/college/InstituteOverview/library.png'
import collegeBanner from '@/app/assets/college/InstituteOverview/college-banner.jpg'
import lushGreenCampus from '@/app/assets/college/InstituteOverview/lushGreenCampus.png'
import placements from '@/app/assets/college/InstituteOverview/placements.jpg'
import alumni from '@/app/assets/college/InstituteOverview/alumni.png'
import studentClubs from '@/app/assets/college/InstituteOverview/StudentClubs.png'
import eventsAndFests from '@/app/assets/college/InstituteOverview/eventsAndFests.jpg'

const InsCard = ({ cardNo }: { cardNo: number }) => {
    let mysrc = lushGreenCampus;
    let myalt = "Lush Green Campus";
    if (cardNo === 2) {
        mysrc = library;
        myalt = "Library"
    }
    if (cardNo === 3) {
        mysrc = placements;
        myalt = "Placements";
    }
    if (cardNo === 4) {
        mysrc = collegeBanner;
        myalt = 'College Banner';
    }
    if (cardNo === 5) {
        mysrc = alumni;
        myalt = 'Alumni Network';
    }
    if (cardNo === 6) {
        mysrc = studentClubs;
        myalt = 'Student Clubs';
    }
    if (cardNo === 7) {
        mysrc = eventsAndFests;
        myalt = 'Events and Fests';
    }

    if (cardNo === 10) {
        return (
            <div>
                <div id='InstituteOverviewTitleCard' className='px-6 py-4 bg-amber-100 mx-2 my-2'>
                    <h1 className='text-3xl text-gray-500'>Institute Overview</h1>
                    <div className='bg-base-300 my-2 w-full h-1'/>
                    <p className='mx-1'>The University College of Engineering (UCE) has the distinction of being the oldest and the biggest among the Engineering Colleges of the erstwhile State of Andhra Pradesh. Established in the year 1929, eleven years after the formation of Osmania University. It was the 6th Engineering College to be established in the whole of British India.</p>
                </div>
            </div>
        )
    }

    if (cardNo === 11) {
        return (
            <div>
                <div id='KeyAspects' className='px-6 py-4  bg-amber-100 mx-2 my-2'>
                    <h1 className='text-3xl text-gray-500'>Key Aspects</h1>
                    <div className='bg-base-300 my-2 w-full h-1'/>
                    <p className='mx-1'>The University College of Engineering (UCE) has the distinction of being the oldest and the biggest among the Engineering Colleges of the erstwhile State of Andhra Pradesh. Established in the year 1929, eleven years after the formation of Osmania University. It was the 6th Engineering College to be established in the whole of British India.</p>
                </div>
            </div>
        )
    }

    return (
        <Image src={mysrc} alt={myalt} className={'object-cover ease-in-out hover:scale-120 transition-all duration-300 cursor-pointer' + 'overflow-hidden border-none relative'} />      
    )
}

export default InsCard