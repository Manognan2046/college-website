import React from 'react'
import Link from 'next/link'


const departments = () => {
  return (
    <div className='min-h-screen'>
      <h1 className='bg-blue-300 py-10 px-2 font-bold text-5xl select-none font-mono border-accent text-center'>
        Departments
      </h1>
      <div className='grid-cols-3 md:grid-cols-1 space-x-15 justify-center '>
        <h1></h1>
      </div>
    </div>
  )
}

export default departments