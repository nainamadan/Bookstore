const router=require('express').Router();
const User=require("../models/user");
// const bcrypt=require("bcryptjs")
// const jwt=require("jsonwebtoken");
const {authenticatetoken}=require("./userAuth");


// cart me agr mai order btn click krti hu toh vo sb books cart me se remove hojega or order wale ui me chla jayega
// place order
// router.post("/place-order",authenticatetoken,async(req,resp)=>{
//   try{
// const {id}=req.headers;
// const{order}=req.body;
//  if (!order || order.length === 0) {
//       return resp.status(400).json({ message: "No order data provided" });
//     }
// // jo saare orders h vo array me store h 
// for(const orderdata of order){
//   const neworder=new Order({user:id,book:orderdata.id});
//   // db me save krdo
//   const orderdatafromdb=await neworder.save();

//   // save order in usermodel
//   await User.findByIdAndUpdate(id,{$push:{orders:orderdatafromdb._id}})
// // cart clearing
// await User.findByIdAndUpdate(id,{$pull:{cart:orderdata.id}})
// }
// return resp.json({
//   status:"Success",
//   message:"order placed successfully",
// })
//   }
//   catch(err){
//     resp.status(500).json({message:"internal server error"})
//   }
// })
// router.post("/place-order", authenticatetoken, async (req, resp) => {
//   try {
//     const id = req.user.id;
//     const { order } = req.body; // expecting [{ id: "bookId" }]

//     if (!order || order.length === 0) {
//       return resp.status(400).json({ message: "No order data provided" });
//     }

//     for (const orderdata of order) {
//       // create and save order
//       const newOrder = new Order({
//         user: id,
//         book: orderdata.bookId, // or orderdata.bookId
//       });

//       const orderFromDb = await newOrder.save();

//       // add order reference to user
//       await User.findByIdAndUpdate(id, {
//         $push: { orders: orderFromDb._id },
//       });

//       // remove book from cart
//       await User.findByIdAndUpdate(id, {
//         $pull: { cart: orderdata.id },
//       });
//     }

//     return resp.json({
//       status: "Success",
//       message: "Order placed successfully",
//     });
//   } catch (err) {
//     console.error(err);
//     resp.status(500).json({ message: "internal server error" });
//   }
// });
// router.post("/place-order", authenticatetoken, async (req, resp) => {
//   try {
//     const userId = req.user.id;
//     const { order } = req.body; // expecting [{ bookId: "..." }]

//     if (!order || order.length === 0) {
//       return resp.status(400).json({ message: "No order data provided" });
//     }

//     const orderIds = [];
//     const bookIds = order.map(o => mongoose.Types.ObjectId(o.bookId));


//     // save all orders
//     for (const bookId of bookIds) {
//       const newOrder = new Order({ user: userId, book: bookId });
//       const savedOrder = await newOrder.save();
//       orderIds.push(savedOrder._id);
//     }

//     // update user once: add orders and remove from cart
//     await User.findByIdAndUpdate(userId, {
//       $push: { orders: { $each: orderIds } },
//       $pullAll: { cart: bookIds },
//     });

//     return resp.json({
//       status: "Success",
//       message: "Order placed successfully",
//     });
//   } catch (err) {
//     console.error(err);
//     resp.status(500).json({ message: "internal server error" });
//   }
// });
router.post("/place-order", authenticatetoken, async (req, resp) => {
  try {
    const userId = req.user.id;
    const { order } = req.body; // expecting [{ bookId: "..." }]

    if (!order || !Array.isArray(order) || order.length === 0) {
      return resp.status(400).json({ message: "No order data provided" });
    }

    // Validate each bookId
    const bookIds = [];
    for (const o of order) {
      if (!o.bookId || !mongoose.Types.ObjectId.isValid(o.bookId)) {
        return resp.status(400).json({ message: `Invalid bookId: ${o.bookId}` });
      }
      bookIds.push(mongoose.Types.ObjectId(o.bookId));
    }

    const orderIds = [];

    // Save all orders
    for (const bookId of bookIds) {
      const newOrder = new Order({ user: userId, book: bookId });
      const savedOrder = await newOrder.save();
      orderIds.push(savedOrder._id);
    }

    // Update user once: add orders and remove from cart
    await User.findByIdAndUpdate(userId, {
      $push: { orders: { $each: orderIds } },
      $pullAll: { cart: bookIds },
    });

    return resp.json({
      status: "Success",
      message: "Order placed successfully",
      orderIds,
    });
  } catch (err) {
    console.error("Place order error:", err);
    return resp.status(500).json({ message: "Internal server error" });
  }
});

// getorder hiatory
router.post("/get-order-history", authenticatetoken, async (req, resp) => {
  try {
    const { id } = req.headers;
    const userdata=await User.findById(id).populate({
      path:"orders",
      // populate krdiya book ko means konse user se aaya h
      populate:{path:"book"},
    })

  //  const ordersdata=User.orders.reverse();
const ordersdata = [...userdata.orders].reverse();
    return resp.json({
      status: "Success",
      data: ordersdata,
    });
  } catch (err) {
    console.error(err);
    resp.status(500).json({ message: "internal server error" });
  }
});


// get user all order-admin total ordders on website
router.get("/get-all-orders",authenticatetoken,async(req,resp)=>{
  try{
const userdata= await Order.find().populate({path:"book",}).populate({path:"user",}).sort({createsAt:-1})

return resp.json({
  status:"Success",
  data:userdata,
})
  }
  catch(err){
    resp.status(500).json({message:"internal server error"})
  }
})


// update orderstatus
router.post("/update-status/:id", authenticatetoken, async (req, resp) => {
  try {
    const { id } = req.params;
    await Order.findByIdAndUpdate(id,{status:req.body.status})
   
    return resp.json({
      status: "Success",
      message: "status changed successfully",
    });
  } catch (err) {
    console.error(err);
    resp.status(500).json({ message: "internal server error" });
  }
});

module.exports=router;