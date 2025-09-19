const jwt=require("jsonwebtoken");
const User = require("../models/user");
// req client  bhejta h resp hm bhejte h or agr sb sahi hua toh next middleware call hota h 
// authorisation btayega ek user jo h vo kya kr skta h 
const authenticatetoken=(req,resp,next)=>{
  // req header me se authorisation nikaalege .
  const authheader=req.headers["authorization"];
  // eg token provide ese hote h bearer<token>//agr header milje toh usko split krdege space se
  const token=authheader&&authheader.split(" ")[1];

  if(token==null){
    // 401 Unauthorized
    return resp.status(401).json({message:"authentication token required"});
  }
  // vrna jwt verify krega token jo client ne bheja h or key or callback fn
   jwt.verify(token,process.env.JWT_SECRET,(err,user)=>{
    if(err){
      // 403 token expire
      return resp.status(403).json({message:"token expired please signin again"});
    }
    // oyherwise jb hm jwt sign se uske andr payload bhjee the name role vgeara toh vo encode hojata h fir jwt usko verify krta h agr vo sahi niklta h toh vo playload decode hojate h or user ke andr vhyi payload chla jata h 
     console.log("Decoded token payload:", user);
    req.user=user;
    next();
  })
}
module.exports={ authenticatetoken};