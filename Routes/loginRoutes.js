const express=require("express");
const router=express.Router();
const Login=require("../models/login");
const bcrypt=require("bcrypt");
const jwt=require("jsonwebtoken");
const Cart = require("../models/cart");
const authMiddleware=require("../middleware/authMiddleware"); 

router.post("/signup" ,async  (req,res)=>{
try{
const {name,image,email,password}=req.body;
  const exist=await Login.findOne({email});
  if(exist) return res.status(404).json({success:false,messsage:"email is already exist"})

    const hash=await bcrypt.hash(password,10);

    const newUser= new Login({name,image,email,password:hash});
    await newUser.save()

    res.status(201).json({success:true,messsage:"user is ragister successfulyy",newUser:newUser})
}   
catch(err){
res.status(500).json({success:false,messsage:"server error "})
}
})

router.post("/login",async (req, res) => {
  try {
    const {  email, password } = req.body;

    const exist = await Login.findOne({ email });
    if (!exist) {
      return res.status(404).json({ success: false, message: "User does not exist" });
    }

    const match = await bcrypt.compare(password, exist.password);
    if (!match) {
      return res.status(401).json({ success: false, message: "Incorrect password" });
    }

    const token = jwt.sign(
      { id: exist._id, email: exist.email },
      "arun@123",
      { expiresIn: "1d" }
    );

    res.cookie("token", token);

    res.status(200).json({
      success: true,
      message: "User login successful",
      user: exist,
      token:token
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
});

router.get("/get", authMiddleware, async (req,res)=>{
const user =await Login.find();
if(user) return res.status(201).json({success:"true",message:"user is getting successfulyy",user:user});

res.status(404).json({success:"false",message:"user is not  getting "})
})

router.put("/update/:id" , authMiddleware,async (req,res)=>{
const {id}=req.params;
const {name,image,email,password}=req.body;
if(!email || !password  || !name || !image ){
res.status(404).json({success:false,message:"email and password is not define"})
}

const hash=await bcrypt.hash(password,10);

const update = await Login.findByIdAndUpdate(id,{name,image,email,password:hash});

if(!update) return res.json({success:false,message:"user is not updated"})
    res.status(201).json({success:true,message:"user is updated successfully"})
})

router.patch("/patch/:id", authMiddleware,async(req,res)=>{
    const {id}=req.params;
    let {password ,email,name,image}=req.body;
    const obj={}
    if(email){
            obj.email=email
    }
    if(password){
         password=await bcrypt.hash(password,10);
         obj.password=password
        }
    if(name){
        obj.name=name
    }
    if(image){
      obj.image=image
    }

    const update = await Login.findByIdAndUpdate(id,obj)
    if(update){
      res.status(201).json({success:true,message:"user is updated successfully",user:update})
    }
    else{
        return res.status(404).json({success:false,message:"user is not definded"})
    }
})

router.delete("/delete/login/:id" , authMiddleware,async (req,res)=>{
const {id}=req.params;
const deleteUser = await Login.findByIdAndDelete(id)
 const allUsers = await Login.find();

  res.json(allUsers);
})

router.post("/logout", (req, res) => {
  res.clearCookie("token");
  return res.status(200).json({
    success: true,
    message: "Logout successful",
  });
});

module.exports=router;