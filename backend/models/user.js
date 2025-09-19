const mongoose=require('mongoose')        //create schemas
const User=new mongoose.Schema({
  username:{
    type:String,
    required:true,
    unique:true,
  },
 email:{
    type:String,
    required:true,
    unique:true,
  },
  password:{
    type:String,
    required:true,
  },
   address:{        //jha pe book jayegi
    type:String,
    required:true,
  },
   avatar:{                 //icon
    type:String,
    default:"https://cdn-icons-png.flaticon.com/128/3177/3177440.png"
  },
  role:{          // 2 role h jo deafult hoga vou ser h agr databse me change krne jarhi h toh admin
    type:String,
    default:"user",
    enum:["user","admin"],
  },
  // fav me book store krni h 
  favourite:[
    {
      type:mongoose.Types.ObjectId,
ref:"books",
    },
  ],
  cart:[
    {
      type:mongoose.Types.ObjectId,
ref:"books",
    },
  ],
  orders:[
    {
      type:mongoose.Types.ObjectId,
ref:"order",
    },
  ],
},{timestamps:true})
module.exports=mongoose.model("user",User)