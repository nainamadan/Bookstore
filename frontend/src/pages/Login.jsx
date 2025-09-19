import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'
import { authActions } from'../store/auth'
import{useDispatch} from 'react-redux'
const Login = (props) => {
   const[value,setvalues]=useState({
      username:"",
      // email:"",
      password:"",
      // address:"",
    })
  
    const navigate=useNavigate();
    // use selctor help to select whta is the current state and dispatch is used to change that thing
     const dispatch=useDispatch();
    const change=(e)=>{
      const{name,value: fieldValue}=e.target;
  setvalues({...value,
     [name]: fieldValue
  })
    }
  
    const submit = async () => {
    try {
      if (!value.username ||  !value.password) {
        alert("All fields are required");
        return;
      }
  
      const response = await axios.post(
        "http://localhost:1000/api/v1/sign-in",
        value
      );
      // console.log(response.data.message); // "signup successfully"
      // localstoreage me daata laana
      // authaction login or logout directly bn jaate h inko call krne k liye check kro reducer  me login or logout state h ya hi
      dispatch(authActions.login());    
      // changed role after login
        dispatch(authActions.changeRole(response.data.role));         //
      localStorage.setItem('id',response.data.id);
      localStorage.setItem("token",response.data.token);
      localStorage.setItem("role",response.data.role);
      // login krte hi profile page pe chle jaao
      navigate("/profile");
       // Fetch profile
  // Save profile
localStorage.setItem("profile", JSON.stringify(response.data.profile));

// Save cart
localStorage.setItem("cart", JSON.stringify(response.data.cart));
    // Fetch cart
  
      // navigate("/login");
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
     <div  className="bg-zinc-800 rounded-lg px-6 py-6 w-full sm:w-5/6 md:w-3/6 lg:w-2/6">
<h2  className='text-xl text-zinc-200'>Login</h2>
<div className='mt-4'>

    <label className='text-zinc-400'>Username</label>
<input type="text"placeholder='username' className='w-full bg-zinc-900 text-zinc-100 mt-2 2 outline-none rounded  px-3 py-2'name="username" required  value={value.username} onChange={change}/>
</div>
<div className='mt-4'>
  <label className='text-zinc-400'>Password</label>
<input type="text" placeholder='password'className='w-full bg-zinc-900 text-zinc-100 mt-2 outline-none rounded  px-3 py-2'name="password" required  value={value.password} onChange={change}/>
</div>
<div className="flex justify-center mt-4">
  <button className="bg-blue-400 text-white mt-4 px-6 py-2 rounded hover:bg-blue-500"  onClick={submit}>
   Login
  </button>
</div>
<h2 className='mt-4 text-white text-center'>or</h2>
<p className='mt-4 text-white text-center'>Dont'h have an account?   <Link   to="/signup"className='text-blue-300'>Signup</Link></p>
     </div>
    </div>
  )
}

export default Login
