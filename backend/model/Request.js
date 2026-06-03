const mongoose=require('mongoose')

var requestSchema=mongoose.Schema({
    Name:String,
    Age:Number,
    Email:String,
    Phone:Number,
    BloodType:String,
    Category:{
        type:String,
        enum:["donor","reciever"]},
    Units:Number,
    Status:{
        type:String,
        default:"pending"
    }
})
module.exports=mongoose.model("Request",requestSchema)