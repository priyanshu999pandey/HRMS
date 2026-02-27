import React from 'react'
import { NavLink, Outlet } from 'react-router-dom'

const LeaveManagement = () => {
  return (

    <div>

      {/* Horizontal Menu */}
      <div className="flex items-center gap-6 bg-white shadow h-15 pl-8 text-sm">

        <NavLink
          to="leave-calendar"
          className={({ isActive }) =>
            isActive
              ? "text-[var(--color-primary-dark)] font-semibold border-b-2 border-[var(--color-primary)] pb-1"
              : "text-gray-600"
          }
        >
          View Leave Calendar
        </NavLink>


        <NavLink
          to="update-calendar"
          className={({ isActive }) =>
            isActive
              ? "text-[var(--color-primary-dark)] font-semibold border-b-2 border-[var(--color-primary)] pb-1"
              : "text-gray-600"
          }
        >
          Update Leave Calendar
        </NavLink>


        <NavLink
          to="approve-leave"
          className={({ isActive }) =>
            isActive
              ? "text-[var(--color-primary-dark)] font-semibold border-b-2 border-[var(--color-primary)] pb-1"
              : "text-gray-600"
          }
        >
          Approve Leave Requests
        </NavLink>


        <NavLink
          to="reject-leave"
          className={({ isActive }) =>
            isActive
              ? "text-[var(--color-primary-dark)] font-semibold border-b-2 border-[var(--color-primary)] pb-1"
              : "text-gray-600"
          }
        >
          Reject Leave Requests
        </NavLink>


        <NavLink
          to="leave-balance"
          className={({ isActive }) =>
            isActive
              ? "text-[var(--color-primary-dark)] font-semibold border-b-2 border-[var(--color-primary)] pb-1"
              : "text-gray-600"
          }
        >
          Leave Balance Monitor
        </NavLink>

      </div>


      {/* Page Content */}
      <div className="p-6">
        <Outlet />
      </div>

    </div>

  )
}

export default LeaveManagement