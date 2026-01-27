import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { logoutUser } from '../redux/slices/userSlice'

export default function UserNavbar() {
    const dispatch = useDispatch()
    const navigate = useNavigate()

    const handleLogout = async () => {
        await dispatch(logoutUser())
        navigate('/login')
    }

    return (
        <nav className="w-full bg-black/90 border-b border-gray-800">
            <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between">
                <Link to="/" className="text-lg font-bold text-white">StudentMgmt</Link>

                <div className="flex items-center gap-4">
                    <Link to="/" className="text-gray-300 hover:text-green-400">Home</Link>
                    <Link to="/profile" className="text-gray-300 hover:text-green-400">Profile</Link>
                    <button onClick={handleLogout} className="ml-2 px-3 py-1 rounded bg-green-700 hover:bg-green-600">Logout</button>
                </div>
            </div>
        </nav>
    )
}
