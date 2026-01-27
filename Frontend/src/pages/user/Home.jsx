import React from 'react'
import { useSelector } from 'react-redux'
import UserNavbar from '../../components/UserNavbar'

const Home = () => {
  const user = useSelector(state => state.user.user)
  return (
    <>
      <UserNavbar />
      <div className="min-h-screen bg-black">
        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className=" from-gray-900 to-black border border-gray-800 rounded-2xl shadow-2xl p-8 md:p-12">
            <div className="text-center mb-8">
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
                Welcome, <span className="text-green-500">{user ? user.name : 'Guest'}</span>
              </h1>
              <div className="w-24 h-1  mx-auto mb-6"></div>
              <p className="text-gray-400 text-lg">This is your Homepage</p>
            </div>

            <div className="mt-12 text-center">
              <p className="text-gray-500 text-sm">
                {user ? 'You are logged in and ready to go!' : 'Please log in to access all features'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Home