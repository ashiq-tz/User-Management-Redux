import React, { useState, useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { updateUserProfile, uploadProfileImage, fetchUserProfile } from '../../redux/slices/userSlice';
import { toast } from 'react-toastify';
import UserNavbar from '../../components/UserNavbar';

const Profile = () => {
  const dispatch = useDispatch();
  const { user, loading } = useSelector((state) => state.user);

  const [name, setName] = useState(user?.name || '');
  const [isEditing, setIsEditing] = useState(false);
  const fileInputRef = useRef(null);

  useEffect(() => {
    if (user) {
      setName(user.name || '');
    }
  }, [user]);

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (file) {
      await dispatch(uploadProfileImage(file));
      toast.success("Profile image updated")
      dispatch(fetchUserProfile());
    }
  };

  const handleUpdateProfile = (e) => {
    e.preventDefault();
    if (name === "") toast.error("enter proper name")
    if (name.trim() !== user.name) {
      dispatch(updateUserProfile({ name }));
    }
    setIsEditing(false);
  };

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black text-white">
        <p>Please log in.</p>
      </div>
    );
  }

  return (
    <>
      <UserNavbar />
      <div className="min-h-screen bg-black flex items-center justify-center text-white p-4">
        <div className="w-full max-w-md bg-gray-900 border border-gray-800 rounded-lg p-8 flex flex-col items-center space-y-6">

          {/* Profile Image */}
          <div className="flex flex-col items-center gap-3">
            <div className="w-32 h-32 bg-gray-800 rounded-full overflow-hidden border-2 border-gray-700 relative">
              {user.profileImage ? (
                <img
                  src={user.profileImage}
                  alt={user.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-gray-500 font-bold text-2xl">
                  {"profile"}
                </div>
              )}

              {/* Loading Overlay within the image circle for better feedback */}
              {loading && (
                <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                  <span className="text-xs text-white">Updating...</span>
                </div>
              )}
            </div>
            <button
              type="button"
              onClick={() => fileInputRef.current.click()}
              className="text-sm text-green-500 hover:text-green-400 font-medium cursor-pointer"
              disabled={loading}
            >
              {loading ? 'Uploading...' : 'Update Photo'}
            </button>
            <input
              type="file"
              ref={fileInputRef}
              className="hidden"
              accept="image/*"
              onChange={handleImageUpload}
            />
          </div>

          {/* User Info */}
          <div className="w-full text-center space-y-4">
            {isEditing ? (
              <form onSubmit={handleUpdateProfile} className="flex flex-col gap-3">
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="bg-gray-800 border border-gray-700 rounded px-3 py-2 text-center text-white focus:outline-none focus:border-green-500"
                />
                <div className="flex justify-center gap-3">
                  <button
                    type="submit"
                    className="text-sm bg-green-600 px-4 py-1.5 rounded hover:bg-green-500 transition cursor-pointer"
                    disabled={loading}
                  >
                    Save
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setIsEditing(false);
                      setName(user.name || '');
                    }}
                    className="text-sm bg-gray-700 px-4 py-1.5 rounded hover:bg-gray-600 transition cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            ) : (
              <div className="flex flex-col items-center">
                <h2 className="text-2xl font-bold">{user.name || 'User'}</h2>
                <p className="text-gray-400 text-sm mb-2">{user.email}</p>
                <button
                  onClick={() => setIsEditing(true)}
                  className="text-sm text-gray-400 hover:text-white  cursor-pointer underline"
                >
                  Edit name
                </button>
              </div>
            )}
          </div>

        </div>
      </div>
    </>
  );
};

export default Profile;