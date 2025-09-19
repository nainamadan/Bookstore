
// USER API
// schemas medels me h   
const router=require('express').Router();
const User=require("../models/user");
const bcrypt=require("bcryptjs")
const jwt=require("jsonwebtoken");
const {authenticatetoken}=require("./userAuth");
// sign up functionality
// post  isliye kyuki user data bhejga
// API OF SIGNUP
router.post("/sign-up",async(req,resp)=>{
try{
const {username,email,password,address,role}=req.body;
// check krege wheter this is avable or not
if(username.length<4){
  return resp.status(400).json({message:"userame length should be greater than 3"})
}
// exist  toh nhi krta  na databse me phle se toh use ko require krlo models me se
const existinguser=await User.findOne({username:username});
if(existinguser){
  return resp.status(400).json({message:"userame already exist"});
}
// check email exist
const existingemail=await User.findOne({email:email});
if(existingemail){
  return resp.status(400).json({message:"email already exist"});
}
// password length
if(password.length<=5){
  return resp.status(400).json({message:"password length should be greater than 5"})
}
// user create krne se phle password ki hasng
const hashpass=await bcrypt.hash(password,10)
// agr ye sb pass hoje toh usercreate hojega
const newuser=new User({
  username:username,
  email:email,
  password:hashpass,
  address:address,
   role: role || "user",  // default user
})
  // save krdiya user ko databse me 
await newuser.save();
return resp.status(200).json({message:"signup successfully"})
}
catch(error){
  // agr error ayega toh status 500(backend errr) chla jayega or hmme ye msg mil jega
resp.status(500).json({message:"internal server error"})
}
})
// api of sign in
// router.post("/sign-in",async(req,resp)=>{
// try{
//   const{username,password}=req.body;
//   // check krege exist krta h ya nhi 
//    const existinguser=await User.findOne({username})
//    if(!existinguser){
//     return resp.status(400).json({message:"invalid credentails"})
//    }
//   //  jo user password daalega vo bcrypt wale password se compare hoga agr same hua data hua toh res 200 aajega vrna nhi
//    await bcrypt.compare(password,existinguser.password,(err,data)=>{
//     if(data){
//       // agr data aaje toh array of claims (claims = info you want inside the token).
//       // const authClaims=[{name:existinguser.username},{role:existinguser.role}];
//       const authClaims = {
//   name: existinguser.username,
//   role: existinguser.role
// };

// //       authClaims → the payload (data inside the token).
// // "bookStore123" → your secret key (used to verify the token later).
// // { expiresIn: "30d" } → token will automatically expire in 30 days.
//       const token=jwt.sign((authClaims),process.env.JWT_SECRET,{expiresIn:"30d"})
//       // return resp.status(200).json({message:"sign in success"}) want to send msg to token
//       return resp.status(200).json({id:existinguser.id,role:existinguser.role,token:token})
//     }
//     else{
//       return resp.status(400).json({message:"invalid cedentials"})
//     }
//    })
// }
// catch(error){
//   // agr error ayega toh status 500(backend errr) chla jayega or hmme ye msg mil jega
// resp.status(500).json({message:"internal server error"})
// }
// })
router.post("/sign-in", async (req, resp) => {
  try {
    const { username, password } = req.body;
    const existinguser = await User.findOne({ username });

    if (!existinguser) {
      return resp.status(400).json({ message: "Invalid credentials" });
    }

    // Compare password using await
    const isMatch = await bcrypt.compare(password, existinguser.password);
    if (!isMatch) {
      return resp.status(400).json({ message: "Invalid credentials" });
    }

    const authClaims = {
      name: existinguser.username,
      role: existinguser.role,
      id: existinguser._id
    };

    const token = jwt.sign(authClaims, process.env.JWT_SECRET, { expiresIn: "30d" });

    return resp.status(200).json({
      id: existinguser._id,
      role: existinguser.role,
      token,
      profile: {
        username: existinguser.username,
        email: existinguser.email,
        address: existinguser.address
      },
      cart: existinguser.cart || []   // only if your User schema has cart
    });

  } catch (error) {
    console.error(error);
    resp.status(500).json({ message: "Internal server error" });
  }
});


// get user information esa krne se user ki saari info datbase me dikhne lg jayegi
router.get("/get-user-Information",authenticatetoken,async(req,resp)=>{
  try{
      console.log("Decoded req.user:", req.user); // 👈 Check yaha kya aa raha hai
// user avaible or not
// id nikaal li headers me se
const {id}=req.user;
console.log("User id from token:", id);
// fir data find krege user h ya nhi vvo data me chla jayega agr us id ka user h toh
// hm password ki jgh baaki sb dikhana chahte h toh usko minus krdo
const data=await User.findById(id).select("-password");
if (!data) {
      return resp.status(404).json({ message: "User not found" });
    }

return resp.status(200).json(data);
  }
  catch(error){
resp.status(500).json({message:"internal server error"})
  }
})

// address update pu request=jisne chnage krna h vo authentcate token hi h na
router.put("/update-address",authenticatetoken,async(req,resp)=>{
  try{
// phle id nikalege
const id=req.headers.id;
const {address}=req.body;
await User.findByIdAndUpdate(id,{address})
return resp.status(200).json({mesaage:"address updated successfully"});
  }catch(err){
    resp.status(500).json({message:"internal server error"})
  }
})
module.exports=router;

// npm i jsonwebtoken is required if you want to implement login, signup, and secure APIs in your Node/Express backend.
// by default jo role h vo user h if i want admin ka role ho toh vo db me jaake role field add krke admin likhna pdega
