import React, { Suspense, useEffect } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import Home from './pages/user/Home'
import Login from './pages/user/Login'
import Signup from './pages/user/Signup'
import Profile from './pages/user/Profile'
import ProtectedUserRoute from './components/ProtectedUser'
import ProtectedAdminRoute from './components/ProtectedAdmin'
import AdminLogin from './pages/admin/AdminLogin'
import { fetchUserProfile } from './redux/slices/userSlice'
import { fetchAdminProfile } from './redux/slices/adminSlice'

const AdminDashboard = React.lazy(() => import('./pages/admin/AdminDashboard'))

import { ToastContainer } from 'react-toastify'

export default function App() {
  const dispatch = useDispatch()
  const user = useSelector(state => state.user.user)
  const adminUser = useSelector(state => state.admin.adminUser)

  useEffect(() => {
    dispatch(fetchUserProfile())
    dispatch(fetchAdminProfile())
  }, [dispatch])

  return (
    <div>
      <Suspense fallback={<div>Loading</div>}>
        <Routes>
          <Route path="/signup" element={!user ? <Signup /> : <Navigate to="/" replace />} />
          <Route path="/login" element={!user ? <Login /> : <Navigate to="/" replace />} />

          <Route path="/" element={
            <ProtectedUserRoute>
              <Home />
            </ProtectedUserRoute>
          } />
          <Route path="/profile" element={
            <ProtectedUserRoute>
              <Profile />
            </ProtectedUserRoute>
          } />

          <Route path="/admin" element={
            <ProtectedAdminRoute>
              <AdminDashboard />
            </ProtectedAdminRoute>
          } />

          <Route path="/admin/login" element={adminUser ? <Navigate to="/admin" replace /> : <AdminLogin />} />

        </Routes>
        <ToastContainer
          position='top-right'
          autoClose={3000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick
          pauseOnHover
          draggable
          theme='colored'
        />
      </Suspense>

    </div>
  )
}
