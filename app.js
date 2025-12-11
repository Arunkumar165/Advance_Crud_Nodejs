const express=require("express");
const app=express();

const connectDB =require("./config/database");
const cors=require("cors");

const router=require("./Routes/loginRoutes");
const cartRouter=require("./Routes/cartRoutes")

const cookieParser=require("cookie-parser");

app.use(express.json());
app.use(cookieParser());

app.use(cors({
   origin:"http://localhost:1234/",
   credentials:true
}))

app.use("/",router);
app.use("/",cartRouter)

connectDB()
.then(()=>{
    app.listen(3002,()=>{
        console.log("server  is connected")
    })
})
.catch((err)=>{
console.error("server is not connected")
})