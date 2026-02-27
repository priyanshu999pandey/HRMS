import React from 'react'
import { NavLink,Outlet } from 'react-router-dom'

const EmployeeManagement = () => {
  return (
    
    <div>

      {/* Horizontal Menu */}
      <div className="flex  items-center gap-6 bg-white shadow h-15 pl-8 text-sm">

        <NavLink
          to="add-employee"
          className={({ isActive }) =>
            isActive
              ? "text-[var(--color-primary-dark)] font-semibold border-b-2 border-[var(--color-primary)] pb-1"
              : "text-gray-600"
          }
        >
          Add New Employee
        </NavLink>


        <NavLink
          to="remove-employee"
          className={({ isActive }) =>
            isActive
              ? "text-[var(--color-primary-dark)] font-semibold border-b-2 border-[var(--color-primary)] pb-1"
              : "text-gray-600"
          }
        >
          Remove Employee
        </NavLink>


        <NavLink
          to="assign-manager"
          className={({ isActive }) =>
            isActive
              ? "text-[var(--color-primary-dark)] font-semibold border-b-2 border-[var(--color-primary)] pb-1"
              : "text-gray-600"
          }
        >
          Assign Managers
        </NavLink>


        <NavLink
          to="view-employee"
          className={({ isActive }) =>
            isActive
              ? "text-[var(--color-primary-dark)] font-semibold border-b-2 border-[var(--color-primary)] pb-1"
              : "text-gray-600"
          }
        >
          View Employees
        </NavLink>


        <NavLink
          to="update-employee"
          className={({ isActive }) =>
            isActive
              ? "text-[var(--color-primary-dark)] font-semibold border-b-2 border-[var(--color-primary)] pb-1"
              : "text-gray-600"
          }
        >
          Update Employee
        </NavLink>

      </div>

      {/* Page Content */}
      <div className="p-6">
        <Outlet />
      </div>

    </div>
  )
}

export default EmployeeManagement