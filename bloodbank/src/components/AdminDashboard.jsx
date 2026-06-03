import { Bloodtype, Close, Delete, Edit, Logout, People } from '@mui/icons-material'
import { Button, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TextField } from '@mui/material'
import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

const AdminDashboard = () => {
  const[donors,setDonors]=useState([])
  const[requests,setRequests]=useState([])
  const[form,setForm]=useState([])
  const[view,setView]=useState("donors")
  const[showForm,setShowForm]=useState(false)
  const[editForm,setEditForm]=useState(false)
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
    setForm({...form,[e.target.name]:e.target.value})
  }

  const addDonor=async()=>{
    await axios.post("http://localhost:5000/donor",form)
    fetchData()
  }

  const editDonor=(d)=>{
    setForm(d)
    setEditForm(true)
  }

  const updateDonor= async()=>{
    await axios.put("http://localhost:5000/donor/edit/"+form._id,form)    //update donor
    alert("Donor Updated")
    fetchData()
  }

  const deleteDonor = async(id)=>{
    await axios.delete("http://localhost:5000/donor/remove/"+id)      //delete donor
    alert("Donor Deleted")
    fetchData()
  }

  const acceptRequest=async(id)=>{
    await axios.put("http://localhost:5000/request/"+id,{Status:"Accepted"})
    alert("Request Accepted")
    fetchData()
  }
  const rejectRequest=async(id)=>{
    await axios.put("http://localhost:5000/request/"+id,{Status:"Rejected"})
    alert("Request Rejected")
    fetchData()
  }

  return (
    <div className='dashboard-container'>
      <div className='sidebar'>
      <br/><br/>
      <h2>Blood Bank</h2><br/>
      <button className='menu-button' onClick={()=>setView('donors')}><People/>Donors</button>
      <button className='menu-button' onClick={()=>setView('request')}><Bloodtype/>Blood Requests</button>
      <button className='menu-button' onClick={()=>navigate("/login")}><Logout/>Logout</button>
      </div>

      <div className='main-content'>
        <div className='data-display'>
        {view==='donors'&&( 
        <div>  
       <div style={{display:"flex",justifyContent:"space-between"}} >
      <h2>Donors</h2>
      <Button variant='contained' color='error' onClick={()=>setShowForm(true)}>+ Add Donor</Button>
      {showForm && (
        <div className='overlay'>
        <div className='add-form'>
        <h2>Add Donor</h2><br/>
        <TextField label="Name" name='Name' value={form.Name} onChange={inputHandler}/>&nbsp;&nbsp;
        <TextField label="Age" name='Age' value={form.Age} onChange={inputHandler}/><br/><br/>
        <TextField label="Email" name='Email' value={form.Email} onChange={inputHandler}/>&nbsp;&nbsp;
        <TextField label="Phone" name='Phone' value={form.Phone} onChange={inputHandler}/><br/><br/>
        <TextField label="Blood Group" name='BloodType' value={form.BloodType} onChange={inputHandler}/><br/><br/>
        <Button variant='contained' color='error' onClick={addDonor}>Submit</Button>&nbsp;&nbsp;
        <Button variant="text" color='error' onClick={()=>setShowForm(false)}>Close</Button>
        </div>
        </div>
      )}

      {editForm &&(
      <div className='overlay'>
      <div className='edit-form'>
      <h2>Edit Donor</h2>
      <TextField label="Name" name='Name' value={form.Name} onChange={inputHandler}/>
      <TextField label="Age" name='Age' value={form.Age} onChange={inputHandler}/>
      <TextField label="Email" name='Email' value={form.Email} onChange={inputHandler}/>
      <TextField label="Phone" name='Phone' value={form.Phone} onChange={inputHandler}/>
      <TextField label="Blood Group" name='BloodType' value={form.BloodType} onChange={inputHandler}/>
      <Button variant='contained' color='error' onClick={updateDonor}>Update</Button>&nbsp;&nbsp;
      <Button variant="text" color='error' onClick={()=>setEditForm(false)}>Close</Button>
      </div>
      </div>  
      )}
      </div>
      <TableContainer>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Name</TableCell>
            <TableCell>Age</TableCell>
            <TableCell>Email</TableCell>
            <TableCell>Phone</TableCell>
            <TableCell>Blood Group</TableCell>
            <TableCell>Actions</TableCell>
          </TableRow> 
        </TableHead>
        <TableBody>
        {donors.map((d)=>{
        return (
         <TableRow key={d._id} style={{padding:"15px"}}>
            <TableCell>{d.Name}</TableCell>
            <TableCell>{d.Age}</TableCell>               
            <TableCell>{d.Email}</TableCell>
            <TableCell>{d.Phone}</TableCell>
            <TableCell>{d.BloodType}</TableCell> 

            <TableCell><Button variant="contained" color="primary" onClick={()=>editDonor(d)}><Edit/></Button>&nbsp;&nbsp;
            <Button variant='contained' color='error' onClick={()=>deleteDonor(d._id)}><Delete/></Button></TableCell>       
         </TableRow>
          )
        })}          
        </TableBody>
      </Table> 
      </TableContainer> 
       </div>
            )}

      {view==="request" &&(
      <div >
      <h2>Blood Requests</h2>
      <TableContainer>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Name</TableCell>
            <TableCell>Age</TableCell>
            <TableCell>Email</TableCell>
            <TableCell>Phone</TableCell>
            <TableCell>Blood Group</TableCell>
            <TableCell>Category</TableCell>
            <TableCell>Units</TableCell>
            <TableCell>Status</TableCell>
            <TableCell>Action</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {requests.map((r)=>{
            return (
         <TableRow key={r._id} style={{padding:"15px"}}>
            <TableCell>{r.Name}</TableCell>
            <TableCell>{r.Age}</TableCell>               
            <TableCell>{r.Email}</TableCell>
            <TableCell>{r.Phone}</TableCell>
            <TableCell>{r.BloodType}</TableCell>  
            <TableCell>{r.Category}</TableCell>  
            <TableCell>{r.Units}</TableCell>      
            <TableCell>{r.Status}</TableCell>
            <TableCell><Button variant='contained' color='success' onClick={()=>acceptRequest(r._id)}>Accept</Button>
              <Button variant='contained' color='error' onClick={()=>rejectRequest(r._id)}>Reject</Button></TableCell>     
         </TableRow>
          )
        })}                    
        </TableBody>
      </Table>  
      </TableContainer>    
       </div>
      )}
       </div>
       </div>
       </div>
  )
}

export default AdminDashboard
