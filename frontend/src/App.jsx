import React, { useEffect } from 'react'
import Navbar from './components/Navbar/Navbar'
import Home from "./pages/Home"
import Footer from './components/Footer/Footer'
import Viewbookdetail from './components/viewdetail/Viewbookdetail'
// import Hero from './components/Home/Hero'
import { BrowserRouter as Router,Routes,Route } from 'react-router-dom'
import Allbooks from './pages/Allbooks'
import Signup from './pages/Signup'
import Login from './pages/Login'
import Profile from './pages/Profile'
import Cart from './pages/Cart'
import { useDispatch, useSelector } from 'react-redux'
import { authActions } from './store/auth'
import Favourite from './components/Profile/Favourite'
// import Userorderhistory from './components/Profile/Userorderhistory'
import Settings from './components/Profile/Settings'
const App = () => {
  const dispatch=useDispatch();
  const role=useSelector((state)=>state.auth.role);
  // useeffect is called whenever  webpage is loaded
  useEffect(()=>{
    // agr local storage me data present h toh computer o nta dege ki page phle se login h usko dubara na kre this is used whenever we reloaad the page
    if(
      localStorage.getItem("id")&&localStorage.getItem("token")&&localStorage.getItem("role")){
        dispatch(authActions.login())
        dispatch(authActions.changeRole(localStorage.getItem("role")));
      }
   
  })
  return (
    <div>
      {/* puri react application vo router ke and rpack hogi  */}
     
        <Navbar /> 
        <Routes>
          {/* path /by default toh home page aayega */}
          <Route exact path="/"element={ <Home />}/>
          <Route exact path="/allbooks"element={ <Allbooks />}/>
          <Route exact path="/login"element={ <Login />}/>
<Route exact path="/signup"element={ <Signup />}/>
<Route exact path="/cart"element={ <Cart/>}/>
<Route exact path="/profile"element={ <Profile />}>
{/* inde means click krne pe by default kha jaye */}
<Route index element={<Favourite/>}/>
{/* <Route exact path="/profile/orderhistory"element={ <Userorderhistory />}></Route>
<Route exact path="/profile/settings"element={ <Settings />}></Route> */}
</Route>

<Route  path="view-book-details/:id" element={<Viewbookdetail />}/>
        </Routes>
        <Footer/>
     
    
    </div>
  )
}

export default App
