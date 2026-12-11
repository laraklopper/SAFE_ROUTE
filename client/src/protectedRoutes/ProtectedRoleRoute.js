import React from 'react'
import { Navigate } from 'react-router-dom'

export default function ProtectedUserRoute({
    currentUser,
    children
}) {
    if (!currentUser || !currentUser.role.admin || !currentUser.role.moderator) {
        return <Navigate to={'/'}/>
    }
  return children
}