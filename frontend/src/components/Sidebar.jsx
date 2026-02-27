import React from "react";
import { useAuth } from "../context/AuthContext";
import { NavLink } from "react-router-dom";
import genc_logo from "../assets/Genicminds-logo.png"
import { FaUser } from "react-icons/fa";
import { MdWork } from "react-icons/md";
import { FaClipboardList } from "react-icons/fa";
import { FaMoneyCheckAlt } from "react-icons/fa";
import { FaTasks } from "react-icons/fa";
import { MdOutlineAccessTime } from "react-icons/md";

const Sidebar = () => {

  const { role } = useAuth();

  return (
    <div className="w-64 bg-white shadow-md min-h-screen">

      {/* Logo */}
     <div className="h-16 border-b border-gray-300 flex items-center px-4 flex justify-center">
  <img
    src={genc_logo}
    alt="Logo"
    className="h-14 w-auto object-contain"
  />
</div>

      <div className="flex flex-col gap-4 mt-10">

        {
          role === "hr" && (
            <>

            <NavLink
                to="hr/employee-management"
                className={({ isActive }) =>
                  `flex items-center gap-3 pl-6 py-3 rounded-r-full mr-6 text-gray-500 font-semibold text-sm  ${
                    isActive
                      ? "bg-[var(--color-primary)] text-white font-semibold"
                      : "hover:bg-blue-50"
                  }`
                }
              >
                <FaUser className="text-lg" />
                Employee Management
              </NavLink>

               <NavLink
                to="hr/payroll-management"
                className={({ isActive }) =>
                  `flex items-center gap-3 pl-6 py-3 rounded-r-full mr-6 text-gray-500 font-semibold text-sm  ${
                    isActive
                      ? "bg-[var(--color-primary)] text-white font-semibold"
                      : "hover:bg-blue-50"
                  }`
                }
              >
                <FaMoneyCheckAlt className="text-lg" />
                Payroll Management
              </NavLink>

              <NavLink
                to="hr/attendance-monitoring"
                className={({ isActive }) =>
                  `flex items-center gap-3 pl-6 py-3 rounded-r-full mr-6 text-gray-500 font-semibold text-sm ${
                    isActive
                      ? "bg-[var(--color-primary)] text-white font-semibold"
                      : "hover:bg-blue-50"
                  }`
                }
              >
                <MdOutlineAccessTime className="text-xl " />
                Attendance Monitoring
              </NavLink>

               <NavLink
                to="hr/leave-management"
                className={({ isActive }) =>
                  `flex items-center gap-3 pl-6 py-3 rounded-r-full mr-6  text-gray-500 font-semibold text-sm ${
                    isActive
                      ? "bg-[var(--color-primary)] text-white font-semibold"
                      : "hover:bg-blue-50"
                  }`
                }
              >
                <FaClipboardList className="text-lg" />
                Leave Management
              </NavLink>


             


              <NavLink
                to="hr/job-management"
                className={({ isActive }) =>
                  `flex items-center gap-3 pl-6 py-3 rounded-r-full mr-6 text-gray-500 font-semibold text-sm  ${
                    isActive
                      ? "bg-[var(--color-primary)] text-white font-semibold"
                      : "hover:bg-blue-50"
                  }`
                }
              >
                <MdWork className="text-lg" />
                Job Management
              </NavLink>


            </>
          )
        }

      </div>

    </div>
  );
};

export default Sidebar;