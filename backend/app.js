// npm init -y for package.json
// npm i express mongoose node modules
// new terminal me dotenv fir new file env create krke usme port no likhna h .ab vha se port yha use krna h
// bycrpy for making password not visible in databse

const express=require('express');
// cors is used data tranfer is done thorught cors in form of json
const cors = require("cors");
const app=express();
app.use(cors());
app.use(express.json());
const user=require("./routes/user")
// config is a fns
require("dotenv").config();
require('./conn/conn');


// to get something on screen
app.get("/",(req,resp)=>{
  resp.send("hello started new journey!!");
})
// routes of signup
app.use("/api/v1",user)
// Book routes
const bookRouter = require("./routes/book");
app.use("/api/v1", bookRouter);
const favRouter = require("./routes/fav");
app.use("/api/v1", favRouter);
const cartRouter = require("./routes/cart");
app.use("/api/v1", cartRouter);
const ordersRouter = require("./routes/orders");
app.use("/api/v1", ordersRouter);
//creating port
app.listen(process.env.PORT,()=>{
  console.log(`server started at port ${process.env.PORT}`);
})
