// api of particular user
const router=require('express').Router();
const User=require("../models/user");
// const bcrypt=require("bcryptjs")
// const jwt=require("jsonwebtoken");
const {authenticatetoken}=require("./userAuth");

// usser existed h or uspe authenticaed token h toh
// add book to fav
// router.put("/add-book-fav",authenticatetoken,async(req,resp)=>{
// try{
// // book ki id or apni user ki id header me se nikaal lo or fir id ka use krke user find kro
// const {bookId,id}=req.headers;
// // ab krne ko mai yha find krke sath sath update krke add kr skti thi but esa nhi krna becoz is se ek hi book baar  baar add hojegi usme
// const userdata= await User.findById(id);
// // /ab ye chcek krega usme included h ya nhi array me 
//  if (!userdata) {
//       return resp.status(404).json({ message: "User not found" });
//     }
// const isbookfav=userdata.favourite.includes(bookId);

// if(isbookfav){
//   return resp.status(200).json({message:"book is already in list of fav"})
// }
// else{  //usko add kro using push
//   await  User.findByIdAndUpdate(id,{$push:{favourite:bookId}})
//   return resp.status(200).json({message:"book is now added in list of fav"})
// }

// }
// catch(err){
//   resp.status(500).json({message:"internal server error"})
// }
// })
router.post("/add-book-fav", authenticatetoken, async (req, resp) => {
  try {
    // when i am writing req.headers taking id than it means that id will only be extracted only  when manualay id is stored..but my id is inside jwtso use
    // const { userid } = req.user.id; // better: use req.user.id from token
    const userid  = req.user.id;
    const { bookId } = req.body; // book _id

    if (!bookId) {
      return resp.status(400).json({ message: "bookId is required" });
    }
     // Find user first
    const user = await User.findById(userid);

    if (!user) {
      return resp.status(404).json({ message: "User not found" });
    }

    // Check if book already in favourites
    if (user.favourite.includes(bookId)) {
      return resp.status(400).json({ message: "Book already in favourites" });
    }

    // Otherwise, add book
    user.favourite.push(bookId);
    await user.save();

    return resp.json({
      status: "Success",
      message: "Book added to favourites",
      data: user.favourite,
    });
  } catch (err) {
    console.error(err);
    resp.status(500).json({ message: "internal server error" });
  }
});
router.post("/delete-book-fav", authenticatetoken, async (req, resp) => {
  try {
    const userid = req.user.id;
    const { bookId } = req.body;

    if (!bookId) {
      return resp.status(400).json({ message: "bookId is required" });
    }

    const userdata = await User.findById(userid);
    if (!userdata) {
      return resp.status(404).json({ message: "User not found" });
    }

    const isBookFav = userdata.favourite.includes(bookId);
    if (!isBookFav) {
      return resp.status(400).json({ message: "Book not in favourites" });
    }

    await User.findByIdAndUpdate(userid, { $pull: { favourite: bookId } });

    return resp.status(200).json({ message: "Book removed from favourites" });
  } catch (err) {
    console.error("Error deleting fav book:", err);
    resp.status(500).json({ message: "Internal server error" });
  }
});



//delet exist krti h fav me toh usko dlt kro
router.delete("/delete-book-fav",authenticatetoken,async(req,resp)=>{
try{
 const userid  = req.user.id;
    const { bookId } = req.body;
const userdata= await User.findById(userid);
 if (!userdata) {
      return resp.status(404).json({ message: "User not found" });
    }
const isbookfav=userdata.favourite.includes(bookId);
if(isbookfav){
  await  User.findByIdAndUpdate(userid,{$pull:{favourite:bookId}})
}
return resp.status(200).json({message:"book removed from fav"})

}
catch(err){
  resp.status(500).json({message:"internal server error"})
}
})


//showing all fav book of partivcular user
router.get("/get-fav-books",authenticatetoken,async(req,resp)=>{
  try{
const id=req.user.id;
// fav schema me maine vo object create kra tha or uska ref books diya tha it means jb hm usko populate krege toh jitne bhi objvet id hojegi vo sb display hojegi
const userdata= await User.findById(id).populate('favourite')
if (!userdata) {
      return resp.status(404).json({ message: "User not found" });
    }
// yha pe sirf fav hi bheja pura data ni bheja
const favbooks=userdata.favourite;
return resp.json({
  status:"Success",
  data:favbooks,
})
  }
  catch(err){
    resp.status(500).json({message:"internal server error"})
  }
})









module.exports=router;