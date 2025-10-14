import React from 'react'
import { Link2Icon } from 'lucide-react'

const BlueListItem = ({href,name}:{href:string;name:string;}) => {
  return <a href={href}><li className='cursor-pointer group relative ListItem'><span className='z-0 absolute inset-0 transform transition-all -translate-x-full bg-blue-400 group-hover:translate-x-0 ease-in-out duration-300'/><span className='relative flex z-10 transition-all group-hover:text-white duration-300 ease-in-out '><div className='rounded-full  my-auto mx-2 group-hover:text-white'><Link2Icon></Link2Icon></div>{name}</span></li></a>
}

export default BlueListItem