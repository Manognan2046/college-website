import React from 'react'

const departmentId = ({params}:{params : string}) => {
  return (
    <div>This is departmentId :- {params.departmentId}</div>
  )
}

export default departmentId