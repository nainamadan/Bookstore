import React, { useEffect, useState } from 'react'
import axios from 'axios';
// import Loader '../components/loader/Loader';
import { useParams } from 'react-router-dom'
import { GrLanguage } from 'react-icons/gr';
import { FaHeart } from "react-icons/fa";
import { FaShoppingCart } from "react-icons/fa";
import { useSelector } from 'react-redux';
import { MdEdit } from "react-icons/md";
import { MdOutlineDeleteForever } from "react-icons/md";
const Viewbookdetail = (props) => {
  const { id }=useParams();
  // console.log(id)
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true); // track loading state
const isloggedin=useSelector((state)=>state.auth.isloggedin)
const role=useSelector((state)=>state.auth.role)
// console.log(isloggedin)
// console.log(role)
  // useEffect(() => {
  //   const fetchBooks = async () => {
  //     try {
  //       const response = await axios.get(`http://localhost:1000/api/v1/get-book-byId/${id}`);
  //       console.log(response);
  //       setData(response.data.data || []); // ensure data is always an array
  //     } catch (err) {
  //       console.error("Error fetching books:", err);
  //     } finally {
  //       setLoading(false);
  //     }
  //   };
  //   fetchBooks();
  // }, []);
  useEffect(() => {
  const fetchBooks = async () => {
    try {
      const token = localStorage.getItem("token"); // 👈 get token

      const response = await axios.get(
        `http://localhost:1000/api/v1/get-book-byId/${id}`,
        {
          headers: {
            Authorization: `Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJuYW1lIjoiYWRtaW4gamkiLCJyb2xlIjoiYWRtaW4iLCJpZCI6IjY4YzQzZTlmOTYyMDE2OTI2Y2E4NjgwMSIsImlhdCI6MTc1Nzc2ODI5NiwiZXhwIjoxNzYwMzYwMjk2fQ.g3lNcbZJXLJn_TVWpvrMuk1zmRr6gUoVmI-Nr6hpl1E `, // 👈 attach token here
          },
        }
      );

      console.log("Book fetched:", response.data);
      setData(response.data.data || []);
    } catch (err) {
      console.error("Error fetching books:", err);
    } finally {
      setLoading(false);
    }
  };
  fetchBooks();
}, [id]);

// const headers={
//   id:localStorage.getItem("id"),
//    authorization: `Bearer ${localStorage.getItem("token")}`,
//    bookId:id,
// }
// const handleFavourite = async () => {
//   try {
//     const response = await axios.put(
//       "http://localhost:1000/api/v1/add-book-fav",
//       {},
//       { headers }
//     );
//     alert( response.data.message);
//   } catch (error) {
//     console.error("Error adding to favourites:", error);
//   }
// };
 
const handleFavourite = async () => {
  try {
    const response = await axios.post(
      "http://localhost:1000/api/v1/add-book-fav",
      { bookId: id }, // 👈 send bookId here
      {
        headers: {
          authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      }
    );
    alert(response.data.message);
  } catch (error) {
    alert(error.response?.data?.message || "Something went wrong");
    console.error("Error adding to favourites:", error);
  }
};
const handleCart = async () => {
  try {
    const response = await axios.post(
      "http://localhost:1000/api/v1/add-to-cart",
      { bookId: id }, // 👈 send bookId here
      {
        headers: {
          authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      }
    );
    alert(response.data.message);
  } catch (error) {
    alert(error.response?.data?.message || "Something went wrong");
    console.error("Error adding to cart:", error);
  }
};


return (
//     <>
//     {data&&(<div className=' px-8 md:px-12 bg-zinc-900 gap-8 py-8 flex flex-col md:flex-row  '>
//       <div className=' bg-zinc-800 rounded p-4  h-[60vh] lg:h-[88vh] w-full lg:w-3/6 flex items-center justify-center gap-8'>{" "}
//       <img src={data.url} alt="/" className=' h-[50vh] lg:h-[70vh] rounded ' />
//       <div className='flex md:flex-col'>
//         <button className='bg-white rounded-full text-3xl p-2 text-red-500'> <FaHeart /></button>
//       <button className='bg-white rounded-full text-3xl p-2 mt-8 text-blue-500' ><FaShoppingCart /></button>
// </div>
      
//       </div>

//       <div className='p-4  w-full lg:w-3/6'>
//       <h1 className='text-4xl text-zinc-300 font-semibold'>{data.title}</h1>
//       <p className='text-zinc-400 mt-1'>{data.author}</p>
//       <p className='text-zinc-500 mt-4 text-xl'>{data.desc}</p>
//       <p className='flex mt-4 items-center justify-start text-zinc-400'>
//         <GrLanguage className='me-3'/>{data.language}
//       </p>
//       </div>
      
//     </div>)}
//     {!data&&<div className='flex items-center justify-center my-80  min-h-screen'><Loader/></div>}
//     </>
 <div className='px-4 md:px-12 bg-zinc-900 py-8 flex flex-col lg:flex-row gap-8'>
      
      {/* Left Section - Image + Buttons side by side */}
      <div className='bg-zinc-800 rounded-lg p-4 w-full lg:w-3/6 flex items-center justify-center gap-6'>
        {/* Book Image */}
        <img
          src={data.url}
          alt={data.title}
          className='h-[40vh] sm:h-[50vh] lg:h-[70vh] rounded object-contain'
        />

        {/* Buttons stacked in column */}
        {isloggedin===true&& role==="user"&&<div className='flex flex-col gap-4'>
          <button className='bg-white rounded-full text-2xl p-2 text-red-500 hover:scale-110 transition' onClick={handleFavourite}>
            <FaHeart />
          </button>
          <button className='bg-white rounded-full text-2xl p-2 text-blue-500 hover:scale-110 transition'  onClick={handleCart}>
            <FaShoppingCart />
          </button>
        </div>}
          {isloggedin===true&& role==="admin"&&<div className='flex flex-col gap-4'>
          <button className='bg-white rounded-full text-2xl p-2'>
              <MdEdit />
          </button>
          <button className='bg-white rounded-full text-2xl p-2 text-red-500 hover:scale-110 transition'>
            <MdOutlineDeleteForever />
          </button>
        </div>}
      </div>

      {/* Right Section - Book Details */}
      <div className='p-4 w-full lg:w-3/6'>
        <h1 className='text-2xl sm:text-4xl text-zinc-300 font-semibold'>{data.title}</h1>
        <p className='text-zinc-400 mt-1 text-lg'>{data.author}</p>
        <p className='text-zinc-500 mt-4 text-base sm:text-lg'>{data.desc}</p>

        <p className='flex items-center mt-4 text-zinc-400'>
          <GrLanguage className='me-2' /> {data.language}
        </p>
      </div>
    </div>
  );
}

export default Viewbookdetail
