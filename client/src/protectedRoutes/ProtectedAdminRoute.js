import React from 'react'
import { Navigate} from 'react-router-dom';

// Only admins may view the children; everyone else is redirected home
export default function ProtectedAdminRoute(
    {currentUser, children}
) {
    if (currentUser?.role !== 'admin') {
        return <Navigate to={'/'} replace/>
    }
  return children
}
