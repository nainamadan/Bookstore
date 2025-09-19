import React, { useState, useEffect } from 'react'
import axios from "axios"
import Bookcard from '../Bookcard/Bookcard'

const Favourite = () => {
  const [fav, setFav] = useState([]);

  const headers = {
    id: localStorage.getItem("id"),
    authorization: `Bearer ${localStorage.getItem("token")}`,
  };

  useEffect(() => {
    const fetch = async () => {
      try {
        const response = await axios.get(
          "http://localhost:1000/api/v1/get-fav-books",
          { headers }
        );
        setFav(response.data.data);
      } catch (err) {
        console.error("Error fetching favourites:", err.response?.data || err.message);
      }
    };
    fetch();
  }, []);

  return (
    <>
     {fav.length===0&&<div className='text-5xl font-semibold text-zinc-500 flex items-center justify-center w-full h-[100%]'>No fav books to display</div>}
    <div className='grid grid-cols-4 gap-4'>
     
      {fav && fav.map((item, i) => (   // ✅ use "item" not "book"
        <div key={i}>
          <Bookcard data={item} fav={true} />
        </div>
      ))}
    </div>
    </>
  );
}

export default Favourite;
