// admin and user role to books
const Book=require("../models/book");
const router=require('express').Router();
const User=require("../models/user");
const bcrypt=require("bcryptjs")
const jwt=require("jsonwebtoken");
const {authenticatetoken}=require("./userAuth");


// admin role =add book
router.post("/add-book",authenticatetoken,async(req,resp)=>{
  try{
    const user = req.user;  // decoded token payload from JWT
   if(user.role!=="admin"){
    return resp.status(403).json({message:"u are not having access to perform admin work"})
   }
   // check if book already exists (by title + author or any unique field you want)
    const existingBook = await Book.findOne({ title: req.body.title, author: req.body.author });
    if (existingBook) {
      return resp.status(400).json({ message: "This book already exists" });
    }
const book=new Book({
url:req.body.url,
title:req.body.title,
author:req.body.author,
price:req.body.price,
desc:req.body.desc,
language:req.body.language,
})
// new book create hokr usko save krdege
await book.save();
resp.status(200).json({message:"book added successfully"})
  }
  catch(err){
resp.status(500).json({message:"internal server error"})
  }
})

// update book api
router.put("/update-book",authenticatetoken,async(req,resp)=>{
  try{
    // headers me se book id fir usko vo id se find krke update krege
const {bookId}=req.headers;
await Book.findByIdAndUpdate(bookId,{
  url:req.body.url,
title:req.body.title,
author:req.body.author,
price:req.body.price,
desc:req.body.desc,
language:req.body.language,
})
return resp.status(200).json({message:"book updated successfully"})
  }
  catch(err){
    resp.status(500).json({message:"internal server error"})
  }
})


//delet book
router.delete("/delete-book/:id",authenticatetoken,async(req,resp)=>{
  try{
const {bookId}=req.params;

await Book.findByIdAndDelete(bookId);

return resp.status(200).json({message:"book deleted"})

  }
  catch(err){
    resp.status(500).json({message:"internal server error"})
  }
})

// get all books or recently added by admin top pe hogi it means sort -1
// The Get All Books API is designed to fetch all the books stored in your database, usually for displaying to the user.
router.get("/get-all-books",authenticatetoken,async(req,resp)=>{
try{
  // saari books ko find krke jo recent added h usko upr sort krdega
const books=await Book.find().sort({createdAt:-1})
return resp.json({
  status:"Success",
  data:books,
})
}
catch(err){
   resp.status(500).json({message:"internal server error"})
}
})

// get recent books only of some limit
router.get("/get-recent-books",async(req,resp)=>{
try{
  // saari books ko find krke jo recent added h usko upr sort krdega
const books=await Book.find().sort({createdAt:-1}).limit(4)
return resp.json({
  status:"Success",
  data:books,
})
}
catch(err){
   resp.status(500).json({message:"internal server error"})
}
})

//get book details of particulare book
router.get("/get-book-byId/:id",authenticatetoken,async(req,resp)=>{
try{
  // params mtlb url me se lelo uski id
const {id}=req.params;
const books=await Book.findById(id)
return resp.json({
  status:"Success",
  data:books,
})
}
catch(err){
   resp.status(500).json({message:"internal server error"})
}
})
module.exports=router;