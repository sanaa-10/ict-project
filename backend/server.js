const dns = require('dns');
dns.setServers(['8.8.8.8','8.8.4.4']);

const express=require('express')
require('./connection')           //import
var cors=require('cors');
const User = require('./model/User');
const Donor = require('./model/Donor');
const Request=require('./model/Request')

const app=express()

app.use(express.json())       //middleware
app.use(cors())

app.get("/",(req,res)=>{
    res.send("Api running")     //api
})
//user
app.post("/signup",async(req,res)=>{
    const user=new User(req.body)      //signup
    await user.save()
    res.send("Signup Successfull")
})

app.post("/login",async(req,res)=>{
    const{Email,Password}=req.body
    const user=await User.findOne({Email,Password})  //login
if(user){
    return res.json({message:"Login Successful",user:user})
}else{
    return res.status(401).json({message:"Invalid Details"})
}
})

//donor
app.get("/donors",async(req,res)=>{
    const donors =await Donor.find()    //get
    res.json(donors)
})

app.post("/donor",async(req,res)=>{
    const donor=new Donor(req.body)    //add
    await donor.save()
    res.send("Donor Added")
})

app.put("/donor/edit/:id",async(req,res)=>{
    await Donor.findByIdAndUpdate(req.params.id,req.body)    //update
    res.send("Donor Updated")
})

app.delete("/donor /remove/:id",async(req,res)=>{           
    await Donor.findByIdAndDelete(req.params.id)             //delete
    res.send("Donor Deleted")
})

//request
app.post("/request",async(req,res)=>{
    const request=new Request(req.body)        //add
    await request.save()          
    res.send("Request Submitted")
})

app.get("/requests",async(req,res)=>{
    const requests= await Request.find()    //get
    res.json(requests)
})

app.put("/request/:id",async(req,res)=>{
    await Request.findByIdAndUpdate(req.params.id,req.body)
    res.send("Request Updated")   
})

app.listen(5000,()=>{
console.log("Server is running on http://localhost:5000")    //port setting
})