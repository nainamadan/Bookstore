import React, { useEffect, useState } from 'react'
import Sidebar from '../components/Profile/Sidebar'
import {Outlet} from'react-router-dom'
import {useSelector} from"react-redux"
import axios from"axios"
import Loader from '../components/loader/Loader';
const Profile = (props) => {
  // use selctor redux me se value read krta h ek slicer h auth
  // ye slicer jo h vo 2 value lega isloggedin or token jo jwt se
  // const { isLoggedIn, token } = useSelector((state) => state.auth);
  // console.log("Redux se aaya token:", token);
// useffect tb call hoga jb islogged in or toekn milega 
// const isloggedin=useSelector()
// usestate ka use krege to  store the user data
const[profile,setprofile]=useState(null)
const headers={
  id:localStorage.getItem("id"),
   authorization: `Bearer ${localStorage.getItem("token")}`,
}
useEffect(() => {
  if (!localStorage.getItem("token")) return;
  const fetchUserInfo = async () => {
    try {
      const response = await axios.get(
        "http://localhost:1000/api/v1/get-user-Information",
        { headers }
      );
      setprofile(response.data);
    } catch (error) {
      console.error("Error fetching user info:", error.response?.data || error.message);
    }
  };

  fetchUserInfo();
}, []);

  return (
    <div className='bg-zinc-900  px-2 md:px-12  flex flex-col md:flex-row py-8 gap-4 text-white'>
    {!Profile&&<div className='w-full flex items-center justify-center'><Loader/></div>}
    {Profile&& <>
    {/* ab jo ye sidebar h ye kuch data accept krega */}
      <div className='  w-full md:w-1/6  h-screen'><Sidebar data={profile}/></div>
    <div className=' w-full md:w-5/6'><Outlet /></div></>}
    </div>
  )
}

export default Profile
