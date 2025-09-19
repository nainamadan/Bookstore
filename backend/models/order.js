const mongoose=require('mongoose')        //create schemas
const orderSchema=new mongoose.Schema({
  // kis user ne order kiya h  isliye yha array create nhi krege kyuki ek hi user hoga
user:{
   type:mongoose.Schema.Types.ObjectId,
  ref:"User",
  required: true,
},
// konsi book order krni h
book:{
  type:mongoose.Schema.Types.ObjectId,
  ref:"Book",
  required: true,
},
status:{
  type:String,
  // by default order placed
  default:"Order Placed",
  enum:["Order Placed","Out for delivery","Delivered","Cancelled"],
},

// recent order top pe aaye
},
{timestamps:true}
);
module.exports=mongoose.model("Order",orderSchema)