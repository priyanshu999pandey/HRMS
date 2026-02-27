import React from 'react'
import { useAuth } from '../context/AuthContext'
import { Navigate } from 'react-router-dom'

const ProtectedRoute = ({children,allowedRole}) => {
    const {role} = useAuth()

    if(role !== allowedRole){
            return (<Navigate to="/login" />)
    }
    return children
}

export default ProtectedRoute