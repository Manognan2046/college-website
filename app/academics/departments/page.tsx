import React from 'react'
import Link from 'next/link'

const departments = () => {
  return (
    <div>
      <h1 className='bg-blue-300 py-10 px-2 font-bold text-5xl select-none font-mono border-accent text-center'>
        Departments
      </h1>
      <div className='flex space-x-15 justify-center '>
        <Link href='/academics/departments/computer-science'>Computer-Science</Link>
        <Link href='/academics/departments/ece'>ece</Link>
        <Link href='/academics/departments/aiml'>aiml</Link>
        <Link href='/academics/departments/civil'>civil</Link>
      </div>
    </div>
  )
}

export default departments