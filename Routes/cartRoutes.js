const express=require("express");
const Cart=require("../models/cart");
const authMiddleware = require("../middleware/authMiddleware");

const router=express.Router();

router.post("/cart",authMiddleware, async (req, res) => {
  const { name, email, password, image } = req.body;

  if (!name || !email || !password || !image) {
    return res.status(400).json({
      success: false,
      message: "name, email, password and image are required"
    });
  }

  const newUser = new Cart({ name, email, password, image });
  await newUser.save();

  res.status(201).json({
    success: true,
    message: "Cart user successfully added",
    cartUser: newUser
  });
});

router.get("/cart/get" ,authMiddleware,async (req,res)=>{

  const user=await Cart.find({})
if(!user){
return  res.status(404).json({success:false,message:"user is not definded"})
}
res.status(201).json({success:true,message:"user is getting successfully",user:user})
})

module.exports=router;