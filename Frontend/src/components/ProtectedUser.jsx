import { useSelector } from "react-redux"
import { Navigate } from "react-router-dom"

function ProtectedUserRoute({ children }) {
  const user = useSelector(state => state.user.user)

  if (!user) {
    return <Navigate to="/login" replace />
  }

  return children
}

export default ProtectedUserRoute
