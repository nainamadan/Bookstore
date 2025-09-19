import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'
const Signup = () => {
  const[value,setvalues]=useState({
    username:"",
    email:"",
    password:"",
    address:"",
  })

  const navigate=useNavigate();
  const change=(e)=>{
    const{name,value: fieldValue}=e.target;
setvalues({...value,
   [name]: fieldValue
})
  }

  const submit = async () => {
  try {
    if (!value.username || !value.email || !value.password || !value.address) {
      alert("All fields are required");
      return;
    }

    const response = await axios.post(
      "http://localhost:1000/api/v1/sign-up",
      value
    );
    alert(response.data.message); // "signup successfully"
    navigate("/login");
  } catch (error) {
    if (error.response) {
      alert(error.response.data.message); // show backend validation msg
    } else {
      console.error(error);
    }
  }
};

  return (
    <div className="bg-zinc-900 min-h-screen flex justify-center items-center px-4 sm:px-6 py-8">
      <div className="bg-zinc-800 rounded-lg px-6 py-6 w-full sm:w-5/6 md:w-3/6 lg:w-2/6">
        <h2 className="text-2xl text-zinc-200 text-center">Sign Up</h2>

        <div className="mt-6 space-y-4">
          {/* Username */}
          <div>
            <label className="text-zinc-400">Username</label>
            <input
              type="text"
              placeholder="username"
              className="w-full bg-zinc-900 text-zinc-100 mt-2 outline-none rounded px-3 py-3 focus:bg-zinc-900"
              name="username"
              required
              value={value.username}
              onChange={change}
            />
          </div>

          {/* Email */}
          <div>
            <label className="text-zinc-400">Email</label>
            <input
              type="email"
              placeholder="xyz@example.com"
              className="w-full bg-zinc-900 text-zinc-100 mt-2 outline-none rounded px-3 py-3"
              name="email"
              required
              value={value.email}
              onChange={change}
            />
          </div>

          {/* Password */}
          <div>
            <label className="text-zinc-400">Password</label>
            <input
              type="password"
              placeholder="password"
              className="w-full bg-zinc-900 text-zinc-100 mt-2 outline-none rounded px-3 py-3"
              name="password"
              required
              value={value.password}
              onChange={change}
            />
          </div>

          {/* Address */}
          <div>
            <label className="text-zinc-400">Address</label>
            <textarea
              className="w-full bg-zinc-900 text-zinc-100 mt-2 outline-none rounded px-3 py-3 h-28 resize-none"
              id="address"
              name="address"
              placeholder="Enter your full address here..."
              required
              value={value.address}
              onChange={change}
            ></textarea>
          </div>

          {/* Button */}
          <div className="flex justify-center">
            <button className="bg-blue-400 text-white w-full sm:w-auto px-6 py-2 rounded hover:bg-blue-500" onClick={submit}>
              Sign Up
            </button>
          </div>
        </div>

        {/* Divider */}
        <div className="flex items-center gap-3 my-6">
          <div className="flex-1 h-px bg-zinc-600"></div>
          <p className="text-zinc-400 text-sm">or</p>
          <div className="flex-1 h-px bg-zinc-600"></div>
        </div>

        {/* Already have an account */}
        <p className="text-zinc-300 text-center">
          Already have an account?{" "}
          <Link to="/login" className="text-blue-400 hover:underline">
            Login
          </Link>
        </p>
      </div>
    </div>
  )
}

export default Signup
