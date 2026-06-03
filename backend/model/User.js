const mongoose=require('mongoose')

var userSchema=mongoose.Schema({
    Name:String,
    Email:String,
    Password:String,
    role:{
        type:String,
        enum:["donor","receiver","admin"],
        default:"donor"
    }
})
module.exports=mongoose.model("User",userSchema )