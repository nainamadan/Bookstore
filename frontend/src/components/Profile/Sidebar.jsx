import React from 'react'
import { FaArrowRightFromBracket } from "react-icons/fa6";
import { Link } from 'react-router-dom'
const Sidebar = ({data}) => {
   if (!data) {
    return null; // or return a loader
  }
  return (
    <div className='bg-zinc-800 p-4 rounded flex flex-col items-center justify-between h-[100%]'>
     <div className='flex flex-col items-center justify-center'>{" "}
      <img src={data.avatar}className='h-[10vh]'/>
     <p className='mt-3 text-xl text-zinc-100 font-semibold'>{data.username}</p>
      <p className='mt-1 text-normal text-zinc-300 font-semibold'>{data.email}</p>
      <div className='w-full mt-4 h-[1px] bg-zinc-500 hidden lg:block'>
 </div>
</div>
{/* links to differnt pages */}
<div className='w-full  flex-col items-center justify-center hidden lg:flex'>
<Link to="/profile" className="text-zinc-100  font-semibold w-full py-2 text-center hover:bg-zinc-500 transition-all duration-300 rounded">Favourites
</Link>
<Link to="/profile/orderhistory" className="text-zinc-100  font-semibold w-full py-2 text-center hover:bg-zinc-500 transition-all duration-300 rounded">orderhistory
</Link>
<Link to="/profile/settings" className="text-zinc-100  font-semibold w-full py-2 text-center hover:bg-zinc-500 transition-all duration-300 rounded">settings
</Link>
</div>
     <button className='bg-zinc-900 w-3/6 lg:w-full mt-4 lg:mt-0  text-white font-semibold flex items-center justify-center'>Logout <FaArrowRightFromBracket  className='me-4'/></button>
    </div>
  )
}

export default Sidebar
