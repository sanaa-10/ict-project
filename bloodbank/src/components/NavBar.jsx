import { AppBar, Box, Button, Toolbar } from '@mui/material'
import React from 'react'
import { Link } from 'react-router-dom'

const NavBar = () => {
  return (
    <div>
      <AppBar style={{backgroundColor:"white"}}>
        <Toolbar>
          <img src="logo.png" alt="logo" width={50}/>
            <h3>Blood Bank</h3>&nbsp;&nbsp;
            <Link to ='/'>
            <Button variant='outlined'>Home</Button>
            </Link>&nbsp;&nbsp;
            <Link to ='/login' >
            <Button color="error" variant="outlined">Login</Button>
            </Link>&nbsp;&nbsp;
            <Link to ='/signup'>
            <Button color='error' variant='contained'>Signup</Button>
            </Link>
        </Toolbar>
      </AppBar>
    </div>
  )
}

export default NavBar
