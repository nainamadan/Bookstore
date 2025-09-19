// import React, { useState } from 'react'
// import { Link } from 'react-router-dom';
// import { FaGripLines } from "react-icons/fa";
// import{ useSelector } from 'react-redux'
// const Navbar = () => {
//   // const links=[

//   //   {
//   //     title:"Home",
//   //     link:"/",
//   //   },
//   //   {
//   //     title:"All Books",
//   //     link:"/allbooks",
//   //   },
//   //    {
//   //     title:"Cart",
//   //     link:"/cart",
//   //   },
//   //    {
//   //     title:"Profile",
//   //     link:"/profile",
//   //   },
//   // ];
//   // react redux 
  
//   // if(isloggedin===false){
//   //   // array me se 2nd position se do kaat do
//   //   links.splice(2,2)
//   // }
//   const baseLinks = [
//   { title: "Home", link: "/" },
//   { title: "All Books", link: "/allbooks" },
// ];

// const protectedLinks = [
//   { title: "Cart", link: "/cart" },
//   { title: "Profile", link: "/profile" },
// ];
//  // Check redux state
//   const isloggedin=useSelector((state)=>state.auth.isloggedin);
// const links = isloggedin ? [...baseLinks, ...protectedLinks] : baseLinks;

//   const[mobilenav,setmobilenav]=useState("hidden")
//   return (
//     <>
//     <nav className='z-50 relative bg-zinc-800   text-white px-8 py-2 flex items-center justify-between'>
//       <Link className='text-2xl font-semibold flex items-center'>
//         <img  className="h-10 me-4"src="https://cdn-icons-png.flaticon.com/128/10433/10433049.png" alt="logo" />
//          <h1>BookHeaven</h1>
//          </Link>
// {/* <div className='nav-links-bookheaven flex items-center gap-x-4'>
//   {/* loop se iterator ke help se links create krege toh hr elmnt ko algalg id dedi i se */}
//  {/* <Link className='flex gap-x-4'> {links.map((items,i)=><div className='hover:text-blue-500 transition-all duratiom-300 cursor-pointer' key={i}>{items.title}{" "}</Link>)}</div> */} 
//  <div className="nav-links-bookheaven block md:flex  items-center">
//  <div className=" hidden md:flex gap-x-4">
//   {links.map((items, i) => (
//     <Link 
//       to={items.link} 
//       key={i} 
//       className="hover:text-blue-500 transition-all duration-300 cursor-pointer"
//     >
//       {items.title}
//     </Link>
//   ))}
// </div>
// {!isloggedin ? (
//   <>
//     <Link 
//       to="/login" 
//       className={`${mobilenav} px-2 py-1 text-3xl font-semibold mb-8 border-blue-500 rounded hover:bg-white text-white hover:text-zinc-800 transition-all duration-300`}
//     >
//       Login
//     </Link>
//     <Link 
//       to="/signup" 
//       className={`${mobilenav} px-2 py-1 text-3xl font-semibold bg-blue-500 rounded hover:bg-white hover:text-zinc-800 transition-all duration-300`}
//     >
//       SignUp
//     </Link>
//   </>
// ) : null}
//  <button className="  block md:hidden text-white text-2xl hover:text-zinc-400" onClick={()=>(mobilenav==="hidden"?setmobilenav("block"):setmobilenav("hidden"))}

//  ><FaGripLines /></button>
// </div>
//   </nav>  
//   <div className={`${mobilenav} bg-zinc-800 h-screen absolute top-0 left-0 w-full z-40 flex flex-col items-center justify-center`}>
//        {links.map((items, i) => (
//     <Link 
//       to={items.link} 
//       key={i} 
//       onClick={()=>(mobilenav==="hidden"?setmobilenav("block"):setmobilenav("hidden"))}
//       className={`${mobilenav}text-white text-3xl mb-8  font-semibold transition-all duration-300 cursor-pointer`}
//     >
//       {items.title}
//     </Link>
//   ))}
// (isloggedin===false&&?(<>  <Link to="/login" className={`${mobilenav}px-2 py-1 text-3xl font-semibold  mb-8 border-blue-500 rounded hover:bg-white  text-white hover:text-zinc-800 transition-all duration-300`}>Login</Link>
// <Link to="/signup" className={`${mobilenav}px-2 py-1 text-3xl font-semibold   bg-blue-500 rounded  hover:bg-white hover:text-zinc-800 transition-all duration-300`}>SignUp</Link></>):(<></>))
//     </div>    
// </>
//   )
// }

// export default Navbar




import React, { useState } from 'react'
import { Link } from 'react-router-dom';
import { FaGripLines } from "react-icons/fa";
import { useSelector } from 'react-redux';

const Navbar = () => {
  // Base links (always visible)
  const baseLinks = [
    { title: "Home", link: "/" },
    { title: "All Books", link: "/allbooks" },
  ];

  // Extra links (only for logged in users)
  const protectedLinks = [
    { title: "Cart", link: "/cart" },
    { title: "Profile", link: "/profile" },
  ];

  // Redux state
  const isloggedin = useSelector((state) => state.auth.isloggedin);

  // Final links
  const links = isloggedin ? [...baseLinks, ...protectedLinks] : baseLinks;

  const [mobilenav, setmobilenav] = useState("hidden");

  return (
    <>
      {/* Navbar Desktop */}
      <nav className="z-50 relative bg-zinc-800 text-white px-8 py-2 flex items-center justify-between">
        <Link to="/" className="text-2xl font-semibold flex items-center">
          <img
            className="h-10 me-4"
            src="https://cdn-icons-png.flaticon.com/128/10433/10433049.png"
            alt="logo"
          />
          <h1>BookHeaven</h1>
        </Link>

        <div className="nav-links-bookheaven block md:flex items-center">
          {/* Desktop links */}
          <div className="hidden md:flex gap-x-4 items-center">
           {links.map((items, i) => (
    <Link
      to={items.link}
      key={i}
      className={`hover:text-blue-500 transition-all duration-300 cursor-pointer 
        ${items.title === "Profile" ? "border border-blue-500 px-2 py-1 rounded" : ""}`}
    >
      {items.title}
    </Link>
  ))}

            {/* Desktop login/signup */}
            {!isloggedin && (
              <>
                <Link
                  to="/login"
                  className="px-2 py-1 border border-blue-500 rounded hover:bg-white hover:text-zinc-800 transition-all duration-300"
                >
                  Login
                </Link>
                <Link
                  to="/signup"
                  className="px-2 py-1 bg-blue-500 rounded hover:bg-white hover:text-zinc-800 transition-all duration-300"
                >
                  SignUp
                </Link>
              </>
            )}
          </div>

          {/* Mobile toggle button */}
          <button
            className="block md:hidden text-white text-2xl hover:text-zinc-400"
            onClick={() =>
              setmobilenav(mobilenav === "hidden" ? "block" : "hidden")
            }
          >
            <FaGripLines />
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`${mobilenav} bg-zinc-800 h-screen absolute top-0 left-0 w-full z-40 flex flex-col items-center justify-center`}
      >
        {links.map((items, i) => (
          <Link
            to={items.link}
            key={i}
            onClick={() => setmobilenav("hidden")}
            className="text-white text-3xl mb-8 font-semibold transition-all duration-300 cursor-pointer"
          >
            {items.title}
          </Link>
        ))}

        {/* Mobile login/signup */}
        {!isloggedin && (
          <>
            <Link
              to="/login"
              onClick={() => setmobilenav("hidden")}
              className="px-2 py-1 text-3xl font-semibold mb-8 border border-blue-500 rounded hover:bg-white text-white hover:text-zinc-800 transition-all duration-300"
            >
              Login
            </Link>
            <Link
              to="/signup"
              onClick={() => setmobilenav("hidden")}
              className="px-2 py-1 text-3xl font-semibold bg-blue-500 rounded hover:bg-white hover:text-zinc-800 transition-all duration-300"
            >
              SignUp
            </Link>
          </>
        )}
      </div>
    </>
  );
};

export default Navbar;
