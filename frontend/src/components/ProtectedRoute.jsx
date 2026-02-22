import { Navigate } from 'react-router-dom'

// Protected Route Component - Checks if user is logged in
const ProtectedRoute = ({ children, allowedRoles }) => {
  const token = localStorage.getItem('token')
  const role = localStorage.getItem('role')
  
  console.log('🔒 [PROTECTED] Token:', token ? 'EXISTS' : 'NONE', '| Role:', role, '| Allowed:', allowedRoles)
  
  // If no token, redirect to login
  if (!token) {
    console.log('❌ [PROTECTED] No token - redirect to login')
    return <Navigate to="/login" replace />
  }
  
  // If specific roles required, check if user has permission
  if (allowedRoles && !allowedRoles.includes(role)) {
    console.log('❌ [PROTECTED] Role mismatch - redirect to login')
    return <Navigate to="/login" replace />
  }
  
  console.log('✅ [PROTECTED] Access granted')
  return children
}

export default ProtectedRoute
