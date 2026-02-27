import React from 'react'
import { NavLink, Outlet } from 'react-router-dom'

const AttendanceMonitoring = () => {
  return (

    <div>

      {/* Horizontal Menu */}
      <div className="flex items-center gap-6 bg-white shadow h-15 pl-8 text-sm">

        <NavLink
          to="employee-attendance"
          className={({ isActive }) =>
            isActive
              ? "text-[var(--color-primary-dark)] font-semibold border-b-2 border-[var(--color-primary)] pb-1"
              : "text-gray-600"
          }
        >
          Employee-wise Attendance
        </NavLink>


        <NavLink
          to="department-attendance"
          className={({ isActive }) =>
            isActive
              ? "text-[var(--color-primary-dark)] font-semibold border-b-2 border-[var(--color-primary)] pb-1"
              : "text-gray-600"
          }
        >
          Department-wise Attendance
        </NavLink>


        <NavLink
          to="attendance-report"
          className={({ isActive }) =>
            isActive
              ? "text-[var(--color-primary-dark)] font-semibold border-b-2 border-[var(--color-primary)] pb-1"
              : "text-gray-600"
          }
        >
          Generate Attendance Report
        </NavLink>

      </div>


      {/* Page Content */}
      <div className="p-6">
        <Outlet />
      </div>

    </div>

  )
}

export default AttendanceMonitoring