import { Button, MenuItem, TextField } from '@mui/material'
import axios from 'axios'
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Signup = () => {
  const[form,setForm]=useState({Name:"",Email:"",Password:"",role:""})
    var navigate=useNavigate()

  const inputHandler=(e)=>{
    setForm({...form,[e.target.name]:e.target.value})
  }

  const handleSignup=(e)=>{
    if(!form.Email||!form.Name||!form.Password||!form.role){
      alert("Please fill in all the fields")
      return;
    }
    try{
     const res=axios.post("http://localhost:5000/signup",form)
      alert("Signup Successful")
      navigate("/login")
    }catch (error){
      console.error("Signup Error:",error)
      alert("Signup failed.Please try again")
    }
  }
  return (
    <div className='auth-container' style={{margin:"50px"}}>
       <br/><br/><br/>
       <div className='auth-box'>
        <h1>Create Account</h1>
        <h5>Signup to get started</h5><br/>
        <TextField label='Name' name='Name' variant='outlined' onChange={inputHandler}/><br/><br/>
        <TextField label='Email' name='Email' variant='outlined' onChange={inputHandler}/><br/><br/>
        <TextField label='Password' name='Password' variant='outlined'  onChange={inputHandler}/><br/><br/>
        <Button className='auth-btn' variant='contained'onClick={handleSignup} >Signup</Button>
        <h5 className='auth-text'>Already have an account?<Button className='auth-link' color="error" variant="text" onClick={()=>navigate("/login")}>Login</Button></h5>
    </div>
    </div>
  )
}

export default Signup
