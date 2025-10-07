import React from 'react'

const departmentId = async ({ params }: { params: { departmentId: string } }) => {

  const depId = params.departmentId;
  return (
    <div>
      <h1 className='bg-blue-300 py-10 px-2 font-bold text-5xl select-none font-mono border-accent text-center'>{depId}</h1>
      
      <div className='font-mono mx-10'>
        <h3 className='text-3xl font-bold'>Details about {depId}</h3>
        <p className='text-2xl'>fetching from the database about {depId}</p>
      </div>
    </div>
  )
}

export default departmentId