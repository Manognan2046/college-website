import React from 'react'
import ScrollFadeIn from '../animations/ScrollFadeIn'
const UpdatesContainer = () => {
  return (
    <div className='container grid my-20 grid-cols-1 md:grid-cols-3 mx-auto scrollbar-thumb-rounded-full scrollbar-track-rounded-full scrollbar-thumb-slate-600 scrollbar-track-slate-100 '>
        <ScrollFadeIn><div id='inner-updates-container-1' className='my-auto'>
            <h1 className='text-3xl text-balance font-bold mx-2'>Updates</h1>
            <ul className='max-h-100 overflow-auto my-5 border-5 mx-2 scrollbar'>
                <a href="https://www.google.com"><li className='ListItem'>Google</li></a>
                <a href="https://www.youtube.com"><li className='ListItem'>Youtube</li></a>
                <a href="https://www.facebook.com"><li className='ListItem'>facebook</li></a>
                <a href="https://www.instagram.com"><li className='ListItem'>Instagram</li></a>
                <a href="https://www.zoom.com"><li className='ListItem'>Zoom</li></a>
                <a href="https://www.twitter.com"><li className='ListItem'>Twitter</li></a>
                <a href="https://www.linkedin.com"><li className='ListItem'>LinkedIn</li></a>
                <a href="https://www.linkedin.com"><li className='ListItem'>LinkedIn</li></a>
                <a href="https://www.linkedin.com"><li className='ListItem'>LinkedIn</li></a>
                <a href="https://www.linkedin.com"><li className='ListItem'>LinkedIn</li></a>
                <a href="https://www.linkedin.com"><li className='ListItem'>LinkedIn</li></a>
                <a href="https://www.linkedin.com"><li className='ListItem'>LinkedIn</li></a>
            </ul>
        </div></ScrollFadeIn>
        <ScrollFadeIn><div id='inner-updates-container-2' className='my-auto'>
            <h1 className='text-3xl text-balance font-bold mx-2'>Foreth Coming Events</h1>
            <ul className='max-h-100 overflow-auto my-5 border-5 mx-2 scrollbar'>
                <a href="https://www.google.com"><li className='ListItem'>Google</li></a>
                <a href="https://www.youtube.com"><li className='ListItem'>Youtube</li></a>
                <a href="https://www.facebook.com"><li className='ListItem'>facebook</li></a>
                <a href="https://www.instagram.com"><li className='ListItem'>Instagram</li></a>
                <a href="https://www.zoom.com"><li className='ListItem'>Zoom</li></a>
                <a href="https://www.twitter.com"><li className='ListItem'>Twitter</li></a>
                <a href="https://www.linkedin.com"><li className='ListItem'>LinkedIn</li></a>
                <a href="https://www.linkedin.com"><li className='ListItem'>LinkedIn</li></a>
            </ul>
        </div></ScrollFadeIn>
        <ScrollFadeIn><div id='inner-updates-container-3' className='my-auto'>
            <h1 className='text-3xl text-balance font-bold mx-2'>Results</h1>
            <ul className='max-h-100 overflow-auto my-5 border-5 mx-2 scrollbar'>
                <a href="https://www.google.com"><li className='ListItem'>Google</li></a>
                <a href="https://www.youtube.com"><li className='ListItem'>Youtube</li></a>
                <a href="https://www.facebook.com"><li className='ListItem'>facebook</li></a>
                <a href="https://www.instagram.com"><li className='ListItem'>Instagram</li></a>
                <a href="https://www.zoom.com"><li className='ListItem'>Zoom</li></a>
                <a href="https://www.twitter.com"><li className='ListItem'>Twitter</li></a>
                <a href="https://www.linkedin.com"><li className='ListItem'>LinkedIn</li></a>
                <a href="https://www.linkedin.com"><li className='ListItem'>LinkedIn</li></a>
            </ul>
        </div></ScrollFadeIn>
        
    </div>
  )
}

export default UpdatesContainer