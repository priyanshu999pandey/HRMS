import React from 'react'
import Navbar from '../components/Navbar'
import Sidebar from '../components/Sidebar'
import { Outlet } from 'react-router-dom'

const MainLayout = () => {
  return (
     
    <div className="flex min-h-screen">

      {/* Sidebar */}
      <Sidebar />

      {/* Right Section */}
      <div className="flex-1 flex flex-col">

        {/* Navbar */}
        <Navbar />

        {/* Changing Content */}
        <div className="flex-1  bg-gray-100">

          <Outlet />

        </div>

      </div>

    </div>

  )
}

export default MainLayout