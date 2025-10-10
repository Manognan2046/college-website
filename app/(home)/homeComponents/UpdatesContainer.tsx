import React from 'react'
import BlueButton from '@/components/ui/BlueButton'
import BlueListItem from '@/components/ui/BlueListItem'
import IntersectionAnimation from '@/app/animations/IntersectionAnimation'

const UpdatesContainer = () => {
  return (
    <div className='container grid my-20 grid-cols-1 md:grid-cols-3 mx-auto'>
        <IntersectionAnimation animation='animate-fadein' ><div id='inner-updates-container-1 mx-auto' className='my-auto'>
            <h1 className='text-3xl text-balance font-bold mx-2 text-gray-500'>Updates</h1>
            <div className='max-w-full mx-2 h-0.5 bg-black my-2'/>
            <ul className='max-h-100 overflow-hidden my-5 border-1 border-gray-500 mx-2'>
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
            <BlueButton wfull={'full'}>Check All Updates</BlueButton>
        </div></IntersectionAnimation>
        <IntersectionAnimation animation='animate-fadein' ><div id='inner-updates-container-2' className='my-auto'>
            <h1 className='text-3xl text-balance font-bold mx-2 text-gray-500'>Forth Coming Events</h1>
            <div className='max-w-full mx-2 h-0.5 bg-black my-2'/>
            <ul className='max-h-100 overflow-hidden my-5 border-1 border-gray-500 mx-2'>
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
            <BlueButton wfull='full'>Check All Information about Upcoming Events</BlueButton>
        </div></IntersectionAnimation>
        <IntersectionAnimation animation='animate-fadein' ><div id='inner-updates-container-3' className='my-auto'>
            <h1 className='text-3xl text-balance font-bold mx-2 text-gray-500'>Results</h1>
            <div className='max-w-full mx-2 h-0.5 bg-black my-2'/>
            <ul className='max-h-100 overflow-hidden my-5 border-1 border-gray-500 mx-2'>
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
            <BlueButton wfull='full'>View All Information on Results</BlueButton>
        </div></IntersectionAnimation>
        
    </div>
  )
}

export default UpdatesContainer