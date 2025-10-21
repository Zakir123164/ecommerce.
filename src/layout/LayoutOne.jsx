import React from 'react'
import Home from '../pages/Home'
import Navbar from '../components/Navbar'
import { Outlet } from 'react-router'
import Banner from '../components/Banner'

const LayoutOne = () => {
  return (
    <>
    
    
    
    <Navbar/>
    <Outlet />
    
    

    
    
    
    
    
    </>
  )
}

export default LayoutOne