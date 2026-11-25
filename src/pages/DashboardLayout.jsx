import React from 'react'
import DashboardNav from '../components/DashboardNav';
import { Outlet } from 'react-router-dom';

function DashboardLayout() {
  return (
    <div className=' bg-gray-200'>
        <DashboardNav />
        <Outlet />
    </div>
  )
}

export default DashboardLayout;