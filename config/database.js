const mongoose=require("mongoose");

const connectDB=async ()=>{
try{
await mongoose.connect("mongodb+srv://Arun:12345@arun.bewhyqa.mongodb.net/data");
console.log("database is connected")
}
catch(err){
console.error("data base is  not connected",err)

}
}
module.exports=connectDB;