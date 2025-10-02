import React from 'react'

const InstituteOverview = () => {
  return (
    <div id='institute-overview' className='container grid grid-cols-1 grid-rows-3 space-x-3 space-y-2 mx-auto my-auto md:grid-cols-3 min-h-screen'>
        <div className='bg-blue-200 text-center text-5xl rounded-2xl  my-auto py-25 overflow-hidden InstituteHover ease-in-out'><h1>Lust Green Campus</h1></div>
        <div className='bg-blue-200 text-center text-5xl rounded-2xl  my-auto py-25 overflow-hidden InstituteHover ease-in-out'><h1>Library</h1></div>
        <div className='bg-blue-200 text-center text-5xl rounded-2xl  my-auto py-25 overflow-hidden InstituteHover ease-in-out'><h1>Infratructure</h1></div>
        <div className='bg-blue-200 text-center text-5xl rounded-2xl my-auto py-25 col-span-3 overflow-hidden InstituteHover'><h1>Osmania University</h1></div>
        <div className='bg-blue-200 text-center text-5xl rounded-2xl  my-auto py-19 InstituteHover ease-in-out'><h1>Organized Student Body</h1></div>
        <div className='bg-blue-200 text-center text-5xl rounded-2xl  my-auto py-25 overflow-hidden InstituteHover ease-in-out'><h1>Hostels</h1></div>
        <div className='bg-blue-200 text-center text-5xl rounded-2xl  my-auto py-25 overflow-hidden InstituteHover ease-in-out'><h1>Placements</h1></div>
    </div>
  )
}

export default InstituteOverview