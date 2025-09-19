import React, { useEffect, useState } from 'react';
import Loader from '../components/loader/Loader';
import Bookcard from '../components/Bookcard/Bookcard';
import axios from 'axios';

const Allbooks = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true); // track loading state

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const response = await axios.get("http://localhost:1000/api/v1/get-recent-books");
        setData(response.data.data || []); // ensure data is always an array
      } catch (err) {
        console.error("Error fetching books:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchBooks();
  }, []);

  return (
    <div className='bg-zinc-900 h-auto px-12 py-8'>
      <h4 className='text-3xl text-yellow-100 mb-6'>All Books</h4>

      {loading ? (
        <div className='flex items-center justify-center my-20'>
          <Loader />
        </div>
      ) : data.length === 0 ? (
        <p className='text-white'>No books available.</p>
      ) : (
        <div className='grid grid-cols-1 sm:grid-cols-3 md:grid-cols-4 gap-4'>
          {data.map((book) => (
            <Bookcard key={book._id} data={book} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Allbooks;
