import React from 'react'
import { NavLink, Outlet } from 'react-router-dom'

const PayrollManagement = () => {
  return (

    <div>

      {/* Horizontal Menu */}
      <div className="flex items-center gap-6 bg-white shadow h-15 pl-8 text-sm">

        <NavLink
          to="manage-salary"
          className={({ isActive }) =>
            isActive
              ? "text-[var(--color-primary-dark)] font-semibold border-b-2 border-[var(--color-primary)] pb-1"
              : "text-gray-600"
          }
        >
          Manage Salary Structure
        </NavLink>


        <NavLink
          to="generate-payroll"
          className={({ isActive }) =>
            isActive
              ? "text-[var(--color-primary-dark)] font-semibold border-b-2 border-[var(--color-primary)] pb-1"
              : "text-gray-600"
          }
        >
          Generate Monthly Payroll
        </NavLink>


        <NavLink
          to="payroll-history"
          className={({ isActive }) =>
            isActive
              ? "text-[var(--color-primary-dark)] font-semibold border-b-2 border-[var(--color-primary)] pb-1"
              : "text-gray-600"
          }
        >
          View Payroll History
        </NavLink>


        <NavLink
          to="salary-slip"
          className={({ isActive }) =>
            isActive
              ? "text-[var(--color-primary-dark)] font-semibold border-b-2 border-[var(--color-primary)] pb-1"
              : "text-gray-600"
          }
        >
          Provide Salary Slip
        </NavLink>

      </div>


      {/* Page Content */}
      <div className="p-6">
        <Outlet />
      </div>

    </div>

  )
}

export default PayrollManagement