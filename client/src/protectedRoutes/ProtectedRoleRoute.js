import React from 'react'
import { Navigate } from 'react-router-dom'

// Only moderators and admins may view the children
export default function ProtectedUserRoleRoute({
    currentUser,
    children
}) {
    if (!['admin', 'moderator'].includes(currentUser?.role)) {
        return <Navigate to={'/'} replace/>
    }
  return children
}
