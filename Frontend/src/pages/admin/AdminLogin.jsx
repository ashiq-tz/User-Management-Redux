import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { loginAdmin } from '../../redux/slices/adminSlice'
import { toast } from 'react-toastify'

const Login = () => {

  const dispatch = useDispatch()
  const navigate = useNavigate()

  const { loading, error, adminUser } = useSelector(state => state.admin)

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const onSubmit = async (e) => {
    e.preventDefault()
    dispatch(loginAdmin({ email, password }))
  }

  useEffect(() => {
    if (adminUser?.isAdmin) {
      navigate('/admin')
    }
  }, [adminUser, navigate])


  return (
    <div className="min-h-screen flex items-center justify-center bg-black px-4">
      <div className="w-full max-w-md">
        <div className="bg-gradient-to-br from-gray-900 to-black border border-gray-800 rounded-2xl shadow-2xl p-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-white mb-2">Admin Login</h2>
          </div>

          <form onSubmit={onSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Email Address</label>
              <input
                value={email}
                onChange={e => setEmail(e.target.value)}
                type="email"
                placeholder="Enter your email"
                className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition duration-200"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Password</label>
              <input
                value={password}
                onChange={e => setPassword(e.target.value)}
                type="password"
                placeholder="Enter your password"
                className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition duration-200"
              />
            </div>

            {error && (
              <div className="bg-red-900/20 border border-red-800 text-red-400 px-4 py-3 rounded-lg text-sm">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-gradient-to-r from-green-600 to-green-500 hover:from-green-500 hover:to-green-600 text-white font-semibold rounded-lg shadow-lg hover:shadow-green-500/50 transition duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Logging in...' : 'Login as admin'}
            </button>
          </form>

        </div>
      </div>
    </div>
  )
}

export default Login

// // AdminLogin.jsx
// import React, { useState, useEffect } from 'react'
// import { useDispatch, useSelector } from 'react-redux'
// import { loginUser } from '../../redux/slices/userSlice'
// import { useNavigate } from 'react-router-dom'

// export default function AdminLogin(){
//   const [email, setEmail] = useState('')
//   const [password, setPassword] = useState('')
//   const dispatch = useDispatch()
//   const nav = useNavigate()
//   const user = useSelector(s => s.user.user)

//   useEffect(() => {
//     if (user && user.isAdmin) nav('/admin')
//     if (user && !user.isAdmin) nav('/') 
//   }, [user, nav])  

//   const submit = async (e) => {
//     e.preventDefault()
//     const res = await dispatch(loginUser({ email, password }))
//     if (res.meta.requestStatus === 'fulfilled') {
//       const u = res.payload
//       if (u?.isAdmin) nav('/admin')
//       else alert('Not an admin')
//     } else {
//       alert(res.payload || 'Login failed')
//     }
//   }

//   return (
//     <form onSubmit={submit} className="max-w-md mx-auto p-4">
//       <h2 className="text-xl mb-3">Admin Login</h2>
//       <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="email" required />
//       <input value={password} type="password" onChange={e=>setPassword(e.target.value)} placeholder="password" required />
//       <button type="submit">Login as admin</button>
//     </form>
//   )
// }
