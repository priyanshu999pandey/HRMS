import React from 'react'
import {useAuth}  from "../context/AuthContext"
import { Navigate } from 'react-router-dom'

const RoleRedirect = () => {
     const { role } = useAuth();


  if(role === "hr"){
    return <Navigate to="hr/employee-management" />;
  }

  if(role === "manager"){
    return <Navigate to="/manager-dashboard" />;
  }

  if(role === "employee"){
    return <Navigate to="/employee-dashboard" />;
  }

  return <Navigate to="/login" />;
 
}

export default RoleRedirect