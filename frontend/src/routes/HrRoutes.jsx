import { Route } from "react-router-dom";
import AttendanceMonitoring from "../pages/hr/AttendanceMonitoring";
import EmployeeManagement from "../pages/hr/EmployeeManagement";
import JobManagement from "../pages/hr/JobManagement";
import LeaveManagement from "../pages/hr/LeaveManagement";
import PayrollManagement from "../pages/hr/PayrollManagement";
import { Navigate } from "react-router-dom";
import AddEmployee from "../pages/hr/employee-management/AddEmployee";
import RemoveEmployee from "../pages/hr/employee-management/RemoveEmployee";
import AssignManager from "../pages/hr/employee-management/AssignManager";
import ViewEmployee from "../pages/hr/employee-management/ViewEmployee";
import UpdateEmployee from "../pages/hr/employee-management/UpdateEmployee";

import ProtectedRoute from "../components/ProtectedRoute";

import ManageSalary from "../pages/hr/payroll-management/ManageSalary";
import GeneratePayroll from "../pages/hr/payroll-management/GeneratePayroll";
import SalarySlip from "../pages/hr/payroll-management/SalarySlip";
import PayrollHistory from "../pages/hr/payroll-management/PayrollHistory";
import EmployeeAttendance from "../pages/hr/attendance-monitoring/EmployeeAttendance";
import DepartmentAttendance from "../pages/hr/attendance-monitoring/DepartmentAttendance";
import AttendanceReport from "../pages/hr/attendance-monitoring/AttendanceReport";
import LeaveBalance from "../pages/hr/leave-management/LeaveBalance";
import RejectLeave from "../pages/hr/leave-management/RejectLeave";
import ApproveLeave from "../pages/hr/leave-management/ApproveLeave";
import UpdateCalendar from "../pages/hr/leave-management/UpdateCalendar";
import LeaveCalendar from "../pages/hr/leave-management/LeaveCalendar";
import ViewApplications from "../pages/hr/job-management/ViewApplications";
import EditJob from "../pages/hr/job-management/EditJob";
import PostJob from "../pages/hr/job-management/PostJob";

const HrRoutes = (
  <>

    {/* Attendance Monitoring */}
    <Route
      path="attendance-monitoring"
      element={
        <ProtectedRoute allowedRole="hr">
          <AttendanceMonitoring />
        </ProtectedRoute>
      }
    >
 <Route index element={<Navigate to="employee-attendance" />} />

 <Route path="employee-attendance" element={<EmployeeAttendance />} />

 <Route path="department-attendance" element={<DepartmentAttendance />} />

 <Route path="attendance-report" element={<AttendanceReport />} />

    </Route>


    {/* Employee Management Nested Routes */}
    <Route
      path="employee-management"
      element={
        <ProtectedRoute allowedRole="hr">
          <EmployeeManagement />
        </ProtectedRoute>
      }
    >

      {/* Default Tab */}
      <Route index element={<Navigate to="add-employee" />} />

      <Route path="add-employee" element={<AddEmployee />} />

      <Route path="remove-employee" element={<RemoveEmployee />} />

      <Route path="assign-manager" element={<AssignManager />} />

      <Route path="view-employee" element={<ViewEmployee />} />

      <Route path="update-employee" element={<UpdateEmployee />} />

    </Route>


    <Route
      path="job-management"
      element={
        <ProtectedRoute allowedRole="hr">
          <JobManagement />
        </ProtectedRoute>
      }
    >
    <Route index element={<Navigate to="post-job" />} />

 <Route path="post-job" element={<PostJob />} />

 <Route path="edit-job" element={<EditJob />} />

 <Route path="view-applications" element={<ViewApplications />} />
    </Route>


    <Route
      path="leave-management"
      element={
        <ProtectedRoute allowedRole="hr">
          <LeaveManagement />
        </ProtectedRoute>
      }
    >
        <Route index element={<Navigate to="leave-calendar" />} />

 <Route path="leave-calendar" element={<LeaveCalendar />} />

 <Route path="update-calendar" element={<UpdateCalendar />} />

 <Route path="approve-leave" element={<ApproveLeave />} />

 <Route path="reject-leave" element={<RejectLeave />} />

 <Route path="leave-balance" element={<LeaveBalance />} />
    </Route>


    <Route
      path="payroll-management"
      element={
        <ProtectedRoute allowedRole="hr">
          <PayrollManagement />
        </ProtectedRoute>
      }
    > 

 <Route index element={<Navigate to="manage-salary" />} />

 <Route path="manage-salary" element={<ManageSalary />} />

 <Route path="generate-payroll" element={<GeneratePayroll />} />

 <Route path="payroll-history" element={<PayrollHistory />} />

 <Route path="salary-slip" element={<SalarySlip />} />


    </Route>

  </>
);

export default HrRoutes;