const mongoose=require('mongoose')        //create schemas(structure of documents)
const book=new mongoose.Schema({
// mongoose.Schema() defines the structure of the documents that will be stored in the MongoDB collection.
  url:{
    type:String,
    required:true,
  },
  title:{
    type:String,
    required:true,
  },
   author:{
    type:String,
    required:true,
  },
   price:{
    type:Number,
    required:true,
  },
   desc:{
    type:String,
    required:true,
  },
   language:{
    type:String,
    required:true,
  },
},
// This is useful for tracking when records were added or modified.
{timestamps:true}
);
module.exports=mongoose.model("books",book)