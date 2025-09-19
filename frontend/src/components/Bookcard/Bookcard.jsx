import React from 'react'
import { Link } from 'react-router-dom';
import axios from "axios";

const Bookcard = ({ data, fav = false }) => {
  const handleRemoveBook = async () => {
    try {
      const response = await axios.post(
        "http://localhost:1000/api/v1/delete-book-fav",
        { bookId: data._id }, // ✅ body
        {
          headers: {
            id: localStorage.getItem("id"),
            authorization: `Bearer ${localStorage.getItem("token")}`,
          }
        }
      );
      alert(response.data.message);
    } catch (err) {
      console.error("Error removing book:", err.response?.data || err.message);
    }
  };
  // const handleRemoveCartBook = async () => {
  //   try {
  //     const response = await axios.post(
  //       "http://localhost:1000/api/v1/delete-book-cart",
  //       { bookId: data._id },
  //       {
  //         headers: {
  //           id: localStorage.getItem("id"),
  //           authorization: `Bearer ${localStorage.getItem("token")}`,
  //         },
  //       }
  //     );
  //     alert(response.data.message);
  //   } catch (err) {
  //     console.error("Error removing from cart:", err.response?.data || err.message);
  //   }
  // };

  return (
    <>
      <Link to={`/view-book-details/${data._id}`}>
        <div className='bg-zinc-800 rounded p-4 flex flex-col'>
          <div className='bg-zinc-900 rounded flex items-center justify-center'>
            <img src={data.url} alt="/" className='h-[25vh]' />
          </div>
          <h2 className='mt-4 text-xl text-zinc-200 font-bold'>{data.title}</h2>
          <p className='mt-2 text-zinc-200 font-semibold'>by {data.author}</p>
          <p className='mt-2 text-xl text-zinc-200 font-semibold '>₹ {data.price}</p>
        </div>
      </Link>

      {/* ✅ Only show button if fav=true */}
      {fav && (
        <button
          className='bg-yellow-50 px-4 py-2 rounded border-yellow-500 text-yellow-500 mt-4'
          onClick={handleRemoveBook}
        >
          Remove from Favourites
        </button>
      )}
      
    </>
  );
};

export default Bookcard;
