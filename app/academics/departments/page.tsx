import React from 'react'
import Link from 'next/link'
import fetchDepartments from '@/controllers/fetchDepartments'

const departments = () => {
  const departmentObjects = fetchDepartments()
  return (
    <div>
      <h1 className='bg-blue-300 py-10 px-2 font-bold text-5xl select-none font-mono border-accent text-center'>
        Departments
      </h1>
      <div className='grid-cols-3 md:grid-cols-1 space-x-15 justify-center '>
        {departmentObjects.map()}
      </div>
    </div>
  )
}

export default departments