const mongoose=require("mongoose");

const schema=new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        unique: true,
        required:true
    },
    password:{
        type:String,
        required:true
    },
     role: { 
        type: String, 
        default: "admin",
        required:true
    }
})

const adminmodel=mongoose.model("Admindata",schema);
module.exports=adminmodel;