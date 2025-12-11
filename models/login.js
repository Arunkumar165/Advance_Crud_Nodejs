const mongoose=require("mongoose");

const login=new mongoose.Schema({
 name:String,
 image:String,
 email:String,
 password:String
})

const Login=mongoose.model("Login",login);

module.exports=Login;