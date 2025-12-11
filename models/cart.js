const mongoose=require("mongoose");

const cartSchema=new mongoose.Schema({
  name:{type:String},
  image:String,
  email:String,
  password:String
})

const Cart=mongoose.model("Cart",cartSchema);

module.exports=Cart;