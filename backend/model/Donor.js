const mongoose=require('mongoose')

var donorSchema=mongoose.Schema({
    Name:String,
    Age:Number,
    Email:String,
    Phone:Number,
    BloodType:String,
})

module.exports=mongoose.model("Donor",donorSchema)