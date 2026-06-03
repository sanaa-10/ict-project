import { Button, TextField } from '@mui/material'
import axios from 'axios'
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Login = () => {
  const [form,setForm]=useState({Email:"",Password:""})
  var navigate=useNavigate()

  const inputHandler=(e)=>{
    setForm({...form,[e.target.name]:e.target.value})
  }
  const handleLogin = async(e)=>{e.preventDefault()
    if(!form.Email||!form.Password){
      alert("Please fill in all fields")
      return;
    }
    try{
    const res=await axios.post("http://localhost:5000/login",form)
    if(res.data.user.role==="admin"){
      navigate("/admin")
    }
    else{
      navigate("/dashboard") 
    }
  }catch(error){
   console.error("Login Error:",error) 
   alert("Invalid Email or Password")
  }
} 
  return (
    <div className='auth-container' style={{margin:"50px"}}>
        <br/><br/><br/>
        <div className='auth-box'>
        <h1>Welcome Back!</h1>
        <h5>Login to your account</h5><br/>
        <TextField label='Email'name='Email' variant='outlined' onChange={inputHandler}/><br/><br/>
        <TextField label='Password' name='Password' variant='outlined' type='password' onChange={inputHandler}/><br/><br/>
        <Button className='auth-btn' color="error" variant='contained' onClick={handleLogin}>Login</Button>
        <h5 className='auth-text'>Don't have an account?<Button className='auth-link' color="error" variant="text" onClick={()=>navigate("/signup")}>SignUp</Button></h5>
    </div>
    </div>
  )
}

export default Login
