import React, { useEffect, useState } from 'react'
// used to fetch data from backend
import axios  from "axios"
import Bookcard from '../Bookcard/Bookcard';
import Loader from '../loader/Loader';
const Recentlyadded = (props) => {
  const[data,setdata]=useState([]);
  // when page is loaded useeffect is callwd automatically
  useEffect(()=>{
    const fetch=async()=>{
      const response=await axios.get("http://localhost:1000/api/v1/get-recent-books")
      setdata(response.data.data)
    }
    fetch();
  },[])
  return (
    <div className='mt-8 px-4'>
      <div>
        <h4 className='text-3xl text-yellow-100'>Recently added books</h4>
        {/* adding boks */}
        <div className='my-8 grid grid-cols-1 sm:grid-cols-3 md:grid-cols-4 gap-4'>
          {!data&&<div className='flex items-center justify-center my-80'><Loader/>{" "}</div>}
          {data&&data.map((items,i)=><div key={i}>
<Bookcard data={items}/>{" "}
          </div>)}
        </div>
      </div>
      
    </div>
  )
}

export default Recentlyadded
