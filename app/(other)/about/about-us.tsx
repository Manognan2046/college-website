import React from 'react'
import Image from 'next/image';
import principal from '@/app/assets/principal.jpg'
import IntersectionAnimation from '@/app/animations/IntersectionAnimation';

const AboutUs = () => {
  return (
    <div id="about-us">
      {/* Mobile View */}
      <div className='lg:hidden grid grid-cols-1 gap-y-2 my-10 gap-x-1 min-h-screen'>
        <div className='mx-auto'>
          <IntersectionAnimation animation='animate-faderightin' duration={0.1}><Image src={principal} alt='Principal' className='mx-auto'></Image>
          <p className='text-center text-gray-500'><strong className='text-black text-2xl'>Prof.P.Chandra Sekhar</strong><br />PRINCIPAL<br />Professor,Department of Electronics and Comm. Engg,UCE,OU</p></IntersectionAnimation>
        </div>
        <div className='text-left mx-10'>
          <IntersectionAnimation animation='animate-fadeleftin'><h1 className='text-3xl'>Ab<strong className='text-blue-400'>ou</strong>t Us</h1>
          <div className='max-w-screen my-2 h-0.5 bg-black'/></IntersectionAnimation>
          <IntersectionAnimation animation='animate-fadeleftin' duration={0.5}><p>The University College of Engineering (UCE) has the distinction of being the oldest and the biggest among the Engineering Colleges of the erstwhile State of Andhra Pradesh. Established in the year 1929, eleven years after the formation of Osmania University. It was the 6th Engineering College to be established in the whole of British India. The College moved to its present permanent building in the year 1947. Today it is the biggest among the campus colleges of Osmania University. The Golden Jubilee of the College was celebrated in 1979, the Diamond Jubilee in 1989 and the Platinum Jubilee in 2004. The College was declared autonomous by the University in 1994 and by UGC in 2010.The University’s accreditation by NAAC with A+ grade and Category-I graded autonomy by UGC are applicable to the College. The institution has received ISO 9001:2015, 14001: 2015 and 50001: 2018 certification in 2023.

The College has received the Technical Education Quality Improvement Program (TEQIP-I, II and III) projects worth of Rs. 40.00 Cr. from Government of India and successfully completed. The college has established three centers of excellences namely, Centre Product Design, Development and Additive Manufacturing (CPDDAM), Cyber Security and Cyber Law, Artificial Intelligence and Machine learning has signed MoUs with industries and foreign Universities.</p></IntersectionAnimation>
        </div>
      </div>


      {/* Large view */}
      <div className='hidden md:hidden lg:block lg:mx-auto lg:my-auto lg:h-screen'>
        <div className='min-h-11/12 border-4 rounded-2xl mx-15 my-10 shadow relative'>
          <div className='bg-blue-400 w-100 h-20 mt-20 ml-3 inset-0 absolute grid grid-cols-2'><h1 className='my-5 text-white font-bold text-4xl text-end mr-5'>About Us</h1><div className='bg-blue-200 w-10 h-20 ml-auto'/></div>
          <div className='absolute inset-0'>
            <Image src={principal} alt='Principal' className='ml-auto mr-25 mt-20 rounded-2xl'></Image>
            <div className='flex justify-end mx-7 mr-10'><p className='text-center text-gray-500'><strong className='text-black text-2xl'>Prof.P.Chandra Sekhar</strong><br/>PRINCIPAL<br />Professor,Department of Electronics and Comm. Engg,<br/>UCE,OU</p></div>
          </div>
          <div className='mx-10 mt-50 text-2xl inset-0 absolute mr-110'>
            <p>The University College of Engineering (UCE) has the distinction of being the oldest and the biggest among the Engineering Colleges of the erstwhile State of Andhra Pradesh. Established in the year 1929, eleven years after the formation of Osmania University. It was the 6th Engineering College to be established in the whole of British India. The College moved to its present permanent building in the year 1947. Today it is the biggest among the campus colleges of Osmania University. The Golden Jubilee of the College was celebrated in 1979, the Diamond Jubilee in 1989 and the Platinum Jubilee in 2004. The College was declared autonomous by the University in 1994 and by UGC in 2010.The University’s accreditation by NAAC with A+ grade and Category-I graded autonomy by UGC are applicable to the College. The institution has received ISO 9001:2015, 14001: 2015 and 50001: 2018 certification in 2023.

The College has received the Technical Education Quality Improvement Program (TEQIP-I, II and III) projects worth of Rs. 40.00 Cr. from Government of India and successfully completed. The college has established three centers of excellences namely, Centre Product Design, Development and Additive Manufacturing (CPDDAM), Cyber Security and Cyber Law, Artificial Intelligence and Machine learning has signed MoUs with industries and foreign Universities.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AboutUs