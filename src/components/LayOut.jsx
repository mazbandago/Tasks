import React from 'react'
import { Outlet } from 'react-router-dom'
import Navbar from './Navbar'

function LayOut() {
  return (
    <>
        <Navbar/>
        <Outlet/>
    </>

  )
}

export default LayOut