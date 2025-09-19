import React, { useState, useEffect } from 'react';
import Loader from '../components/loader/Loader';
import axios from "axios";
import { AiFillDelete } from "react-icons/ai";
import { useNavigate } from 'react-router-dom';

const Cart = () => {
  const [cart, setCart] = useState(null);
  const [total, setTotal] = useState(0);
  const navigate = useNavigate();

  const headers = {
    id: localStorage.getItem("id"),
    authorization: `Bearer ${localStorage.getItem("token")}`,
  };

  // Fetch cart books
  useEffect(() => {
    const fetchCart = async () => {
      try {
        const response = await axios.get(
          "http://localhost:1000/api/v1/get-cart-books",
          { headers }
        );
        setCart(response.data.data || []);
      } catch (err) {
        console.error("Error fetching cart:", err.response?.data || err.message);
        setCart([]);
      }
    };
    fetchCart();
  }, []);

  // Delete book from cart
  const deleteItem = async (id) => {
    try {
      await axios.put(
        `http://localhost:1000/api/v1/remove-from-cart/${id}`,
        {},
        { headers }
      );
      setCart(cart.filter(item => item._id !== id));
    } catch (err) {
      console.error("Error deleting item:", err.response?.data || err.message);
    }
  };

  // Place order
  // const placeorder = async () => {
  //   try {
  //     if (!cart || cart.length === 0) return;

  //     // send correct payload
  //     const orderPayload = cart.map(item => ({ bookId: item._id }));

  //     const response = await axios.post(
  //       "http://localhost:1000/api/v1/place-order",
  //       { order: orderPayload },
  //       { headers }
  //     );

  //     console.log("Order placed:", response.data);

  //     // clear cart and navigate to order history
  //     setCart([]);
  //     navigate("/profile/Userorderhistory");
  //   } catch (err) {
  //     console.error("Error placing order:", err.response?.data || err.message);
  //   }
  // };
// place order
const placeorder = async () => {
  try {
    // Map cart items to only send bookId
    const orderPayload = cart.map(item => ({ bookId: item._id }));

    const response = await axios.post(
      "http://localhost:1000/api/v1/place-order",
      { order: orderPayload },   // correct payload
      { headers }                // headers
    );

    console.log("Order placed:", response.data);

    setCart([]); // clear cart
    navigate("/profile/Userorderhistory"); // redirect
  } catch (err) {
    console.error("Error placing order:", err.response?.data || err.message);
  }
};
  // Calculate total
  useEffect(() => {
    if (cart && cart.length > 0) {
      const totalPrice = cart.reduce((sum, item) => sum + item.price, 0);
      setTotal(totalPrice);
    } else {
      setTotal(0);
    }
  }, [cart]);

  return (
    <div className='bg-zinc-900 px-12 h-screen py-8'>
      {cart === null && <Loader />}

      {cart && cart.length === 0 && (
        <div className='text-5xl font-semibold text-zinc-500 flex items-center justify-center w-full h-[100%]'>
          No books in cart
        </div>
      )}

      {cart && cart.length > 0 && (
        <>
          <h1 className='text-xl font-semibold text-zinc-500 mb-8'>Your Cart</h1>
          {cart.map((item, i) => (
            <div
              key={i}
              className='w-full my-4 rounded flex flex-col md:flex-row p-4 bg-zinc-800 justify-between items-center'
            >
              <img src={item.url} alt={item.title} className='h-[20vh] md:h-[10vh] object-cover' />

              <div className='w-full md:h-auto'>
                <h1 className='text-2xl text-zinc-100 text-start mt-2'>{item.title}</h1>
                <p className='text-normal text-zinc-300 mt-2 hidden md:block lg:hidden'>
                  {item.desc?.slice(0, 65)}...
                </p>
                <p className='text-normal text-zinc-100 mt-2 hidden md:block lg:hidden'>
                  {item.desc?.slice(0, 100)}...
                </p>
              </div>

              <div className='flex w-full md:w-auto items-center justify-between'>
                <h2 className='text-zinc-100 text-3xl font-semibold flex'>₹{item.price}</h2>
                <button
                  className='bg-red-100 text-red-700 border border-red-700 rounded p-2 ms-12'
                  onClick={() => deleteItem(item._id)}
                >
                  <AiFillDelete />
                </button>
              </div>
            </div>
          ))}

          <div className="flex flex-col justify-end mt-6 items-end">
            <h2 className="text-2xl font-semibold text-zinc-100">Total: ₹{total}</h2>
            <button
              className='bg-zinc-100 text-zinc-900 px-3 py-1 text-sm rounded font-medium hover:bg-zinc-200 transition mt-2'
              onClick={placeorder}
            >
              Place your order
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;
