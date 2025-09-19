const router=require('express').Router();
const User=require("../models/user");
// const bcrypt=require("bcryptjs")
// const jwt=require("jsonwebtoken");
const {authenticatetoken}=require("./userAuth");

//put book to cart
router.post("/add-to-cart",authenticatetoken,async(req,resp)=>{
try{
// sbsbe phlebook id or user id nikalo fir check kro us id se koi user exist krta h ya nhi
const userid  = req.user.id;
const { bookId } = req.body; // ✅ better in body
    const id = req.user.id;  
// Find user first
    const user = await User.findById(userid);

    if (!user) {
      return resp.status(404).json({ message: "User not found" });
    }

    // Check if book already in favourites
    if (user.cart.includes(bookId)) {
      return resp.status(400).json({ message: "Book already in cart" });
    }

    // Otherwise, add book
    user.cart.push(bookId);
    await user.save();

    return resp.json({
      status: "Success",
      message: "Book added to cart",
      data: user.favourite,
    });

}
catch(err){
  resp.status(500).json({message:"internal server error"})
}
})



router.put("/remove-from-cart/:bookId",authenticatetoken,async(req,resp)=>{
try{
const {bookId}=req.params;
 const id = req.user.id;      // from JWT
    
 const userdata=await User.findById(id);
 if (!userdata) {
      return resp.status(404).json({ message: "User not found" });
    }
     // check if book is in cart
    const isBookInCart = userdata.cart.includes(bookId);
    if (!isBookInCart) {
      return resp.status(400).json({
        status: "Fail",
        message: "Book not found in cart",
      });
    }
    await User.findByIdAndUpdate(id,{$pull:{cart:bookId}})
return resp.json({
  status:"Success",
  message:"Book removed from cart"
})
}
catch(err){
  resp.status(500).json({message:"internal server error"})
}
})



// get cart of particular user
router.get("/get-cart-books",authenticatetoken,async(req,resp)=>{
  try{
const id=req.user.id;
const userdata= await User.findById(id).populate('cart')
if (!userdata) {
      return resp.status(404).json({ message: "User not found" });
    }
//jo bhi data usne cart me daala usko reverse krke vo top pe aaje
// const cart=userdata.cart.reverse();
 // safer: copy before reversing
    const cart = [...userdata.cart].reverse();
return resp.json({
  status:"Success",
  data:cart,
})
  }
  catch(err){
    resp.status(500).json({message:"internal server error"})
  }
})

module.exports=router;