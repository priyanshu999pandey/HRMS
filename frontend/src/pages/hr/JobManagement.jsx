import React from 'react'
import { NavLink, Outlet } from 'react-router-dom'

const JobManagement = () => {
  return (

    <div>

      {/* Horizontal Menu */}
      <div className="flex items-center gap-6 bg-white shadow h-15 pl-8 text-sm">

        <NavLink
          to="post-job"
          className={({ isActive }) =>
            isActive
              ? "text-[var(--color-primary-dark)] font-semibold border-b-2 border-[var(--color-primary)] pb-1"
              : "text-gray-600"
          }
        >
          Post New Job
        </NavLink>


        <NavLink
          to="edit-job"
          className={({ isActive }) =>
            isActive
              ? "text-[var(--color-primary-dark)] font-semibold border-b-2 border-[var(--color-primary)] pb-1"
              : "text-gray-600"
          }
        >
          Edit Posted Job
        </NavLink>


        <NavLink
          to="view-applications"
          className={({ isActive }) =>
            isActive
              ? "text-[var(--color-primary-dark)] font-semibold border-b-2 border-[var(--color-primary)] pb-1"
              : "text-gray-600"
          }
        >
          View Applications
        </NavLink>

      </div>


      {/* Page Content */}
      <div className="p-6">
        <Outlet />
      </div>

    </div>

  )
}

export default JobManagement