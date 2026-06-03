import { Bloodtype, Home, Logout, NotificationAdd, Notifications, People, Send } from '@mui/icons-material'
import { Button, MenuItem, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TextField } from '@mui/material'
import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

const UserDashboard = () => {
  const [view,setView]=useState('donors')
  const [donors,setDonors]=useState([])
  const [form,setForm]=useState({Name:"",Age:"",Email:"",Phone:"",BloodType:"",Category:"",Units:""})
  const [requests,setRequests]=useState([])
  const[myRequests,setMyRequests]=useState(false)
  const navigate=useNavigate()

  const fetchData=()=>{
  axios.get("http://localhost:5000/donors")
    .then((res)=>setDonors(res.data))
    axios.get("http://localhost:5000/requests")
    .then((res)=>setRequests(res.data))
  }
  useEffect(()=>{
    fetchData()
  },[])

    const inputHandler=(e)=>{
      setForm({...form,[e.target.name]:e.target.value
      })
    }

    const handleRequest=async(e)=>{     
      if(!form.Name||!form.Age||!form.Email||!form.Phone||!form.BloodType||!form.Category||!form.Units){
        alert("Please fill in all fields")
        return;
      }
      console.log("Request Data:",form)
      await axios.post("http://localhost:5000/request",form)
      alert("Request Submitted Successfully")   
    }
  return (
    <div className='dashboard-container'>
      <div className='sidebar'>
      <h2>Blood Bank</h2><br/>
      <button className='menu-button' onClick={()=>setView('donors')}><People/>Available Donors</button>
      <button className='menu-button' onClick={()=>setView('request')}><Bloodtype/>Request Blood</button>
      <button className='menu-button' onClick={()=>setView('notification')}><Notifications/>Notifications</button>
      <button className='menu-button' onClick={()=>navigate("/login")}><Logout/> Logout</button>
      </div>
      
      <div className='main-content'>
        <div className='data-display'>
        {view==='notification' &&(
        <div className='notification-box'>
        <h2>Notification</h2> 
        {requests.map((r)=>{
          return(
            <div className='notification-card' key={r._id}>
              <p><strong>Name:</strong>{r.Name}</p>
              <p><strong>Email:</strong>{r.Email}</p>
              <p><strong>Phone:</strong>{r.Phone}</p>
              <p><strong>Blood Group:</strong>{r.BloodType}</p>
              <p><strong>Units:</strong>{r.Units}</p>
            <p>Your request for <b>{r.BloodType}</b> blood ({r.Units} units)is <b>{r.Status}</b></p>  
            </div>
            )
          })}
        </div>
         )}
        {view==='donors'&&(
          <div>
      <h2>Available Donors</h2>
      <TableContainer>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Name</TableCell>
            <TableCell>Age</TableCell>
            <TableCell>Email</TableCell>
            <TableCell>Phone</TableCell>
            <TableCell>Blood Group</TableCell>

          </TableRow>
        </TableHead>
        <TableBody>
          {donors.map((d)=>{
            return (
              <TableRow key={d._id}>
                <TableCell>{d.Name}</TableCell>
                <TableCell>{d.Age}</TableCell>               
                <TableCell>{d.Email}</TableCell>
                <TableCell>{d.Phone}</TableCell>
                <TableCell>{d.BloodType}</TableCell>               
              </TableRow>
            )
          })}
        </TableBody>
      </Table>
      </TableContainer>
      </div>
      )}

      {view==='request'&&(
      <div>
      <h2>Request Blood</h2><br/>
      <TextField label='Name' name='Name' onChange={inputHandler}/>&nbsp;&nbsp;
      <TextField label='Age' name='Age' onChange={inputHandler}/><br/><br/>
      <TextField label='Email' name='Email' onChange={inputHandler}/>&nbsp;&nbsp;
      <TextField label='Phone Number' name='Phone' onChange={inputHandler}/><br/><br/>
      <TextField select sx={{width:"210px"}} label='Blood Group' name='BloodType' onChange={inputHandler}>
                <MenuItem value="A+">A+</MenuItem>
                <MenuItem value="A-">A-</MenuItem>
                <MenuItem value="B+">B+</MenuItem>
                <MenuItem value="B-">B-</MenuItem>
                <MenuItem value="O+">O+</MenuItem>
                <MenuItem value="O-">O-</MenuItem>
                <MenuItem value="AB+">AB+</MenuItem>
                <MenuItem value="AB-">AB-</MenuItem></TextField>&nbsp;&nbsp;
      <TextField  select sx={{width:"210px"}} label='Category' name='Category' onChange={inputHandler} value={form.Category}>
                <MenuItem value="donor">Donor</MenuItem>
                <MenuItem value="reciever">Reciever</MenuItem></TextField><br/><br/>
      <TextField label='Units' name='Units' onChange={inputHandler}/><br/><br/>
      <Button variant='contained' color='error' onClick={handleRequest}><Send/>Submit Request</Button>
    </div>
      )}
      </div>
      </div>
      </div>
  )
}

export default UserDashboard
