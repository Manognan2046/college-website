import React from 'react'
import Link from 'next/link'

const NotFound = () => {
  return (
    <div className='min-h-screen my-auto py-60'>
            <h1 className='text-4xl text-center text-gray-400 font-extrabold font-serif'>The Page you are looking for does not Exist!</h1>
            <p className='text-2xl text-center font-serif'>Please go back to <Link className='text-blue-400' href={"/"}>Home</Link> Page</p>
    </div>
  )
}

export default NotFound