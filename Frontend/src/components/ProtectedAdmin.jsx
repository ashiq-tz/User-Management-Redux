import { useSelector } from "react-redux"
import { Navigate } from "react-router-dom"

function ProtectedAdminRoute({ children }) {
  const {adminUser,authLoading} = useSelector(state => state.admin)

  if(authLoading){
    return <div>loading...</div>
  }

  if (!adminUser) {
    return <Navigate to="/admin/login" replace />
  }

  if (!adminUser.isAdmin) {
    return <Navigate to="/" replace />
  }

  return children
}

export default ProtectedAdminRoute
