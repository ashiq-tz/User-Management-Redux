import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchUsers, createUser, editUser, deleteUser, searchUsers } from '../../redux/slices/adminSlice';
import { toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import AdminNavbar from '../../components/AdminNavbar';

const AdminDashboard = () => {
  const dispatch = useDispatch();
  const { users, loading, error } = useSelector((state) => state.admin);

  // --- Local State ---
  const [searchTerm, setSearchTerm] = useState('');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  // Form States
  const [userForm, setUserForm] = useState({ name: '', email: '', password: '' });
  const [editUserForm, setEditUserForm] = useState({ id: '', name: '', email: '' });
  const [userToDelete, setUserToDelete] = useState(null);
  const [validationError, setValidationError] = useState('');

  // --- Effects ---
  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  // Debounced Search Effect
  useEffect(() => {
    const timer = setTimeout(() => {
      if (searchTerm.trim() === '') {
        dispatch(fetchUsers());
      } else {
        dispatch(searchUsers(searchTerm));
      }
    }, 400);

    return () => clearTimeout(timer);
  }, [searchTerm, dispatch]);

  // Add User
  const openAddModal = () => {
    setUserForm({ name: '', email: '', password: '' });
    setValidationError('');
    setIsAddModalOpen(true);
  };

  const createNewUser = async (e) => {
    e.preventDefault();
    setValidationError('');

    if (!userForm.name || !userForm.email || !userForm.password) {
      setValidationError('All fields are required');
      toast.error('All fields are required');
      return;
    }

    if (userForm.password.length < 8) {
      setValidationError('Password must be at least 8 characters');
      toast.error('Password must be at least 8 characters');
      return;
    }

    try {
      const resultAction = await dispatch(createUser(userForm));
      if (createUser.fulfilled.match(resultAction)) {
        toast.success('User created successfully');
        setIsAddModalOpen(false);
        dispatch(fetchUsers()); // Refresh list
      } else {
        setValidationError(resultAction.payload || 'Failed to create user');
      }
    } catch (err) {
      setValidationError('An error occurred');
    }
  };

  // Edit User
  const openEditModal = (user) => {
    setEditUserForm({ id: user._id, name: user.name, email: user.email });
    setValidationError('');
    setIsEditModalOpen(true);
  };

  const updateUser = async (e) => {
    e.preventDefault();
    setValidationError('');

    if (!editUserForm.name || !editUserForm.email) {
      setValidationError('Name and Email are required');
      return;
    }

    try {
      const resultAction = await dispatch(editUser({
        id: editUserForm.id,
        data: { name: editUserForm.name, email: editUserForm.email }
      }));
      
      if (editUser.fulfilled.match(resultAction)) {
        toast.success('User updated successfully');
        setIsEditModalOpen(false);
        dispatch(fetchUsers());
      } else {
        setValidationError(resultAction.payload || 'Failed to update user');
      }
    } catch (err) {
      setValidationError('An error occurred');
    }
  };

  // Delete User
  const openDeleteModal = (user) => {
    setUserToDelete(user);
    setIsDeleteModalOpen(true);
  };

  const confirmDelete = async () => {
    if (userToDelete) {
      const resultAction = await dispatch(deleteUser(userToDelete._id));
      if (deleteUser.fulfilled.match(resultAction)) {
        toast.success('User deleted successfully');
      } else {
        toast.error('Failed to delete user');
      }
      setIsDeleteModalOpen(false);
      setUserToDelete(null);
      dispatch(fetchUsers());
    }
  };


  return (
    <>
      <AdminNavbar />
      <div className="min-h-screen bg-black text-white p-6">
        <div className="max-w-6xl mx-auto">

          {/* Header */}
          <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
            <h1 className="text-3xl font-bold pl-4">Admin Dashboard</h1>

            <button
              onClick={openAddModal}
              className="bg-green-600 hover:bg-green-500 text-white px-6 py-2.5 rounded font-medium transition-colors shadow-lg shadow-green-900/20 cursor-pointer"
            >
              + Add New User
            </button>
          </div>

          {/* Search Bar - Instant Search */}
          <div className="bg-gray-900 p-4 rounded-lg border border-gray-800 mb-6 shadow-xl">
            <div className="relative">
              <input
                type="text"
                placeholder="Start typing to search users..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-black border border-gray-700 rounded px-4 py-3 text-white focus:outline-none focus:border-green-500 transition-colors pl-10"
              />
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-500 absolute left-3 top-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>

          {/* Content Area */}
          <div className="bg-gray-900 border border-gray-800 rounded-lg shadow-2xl overflow-hidden">
            {loading ? (
              <div className="p-12 text-center text-gray-400">Loading users...</div>
            ) : error ? (
              <div className="p-12 text-center text-red-500 bg-red-900/10">Error: {error}</div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-gray-950 text-gray-400 text-sm uppercase tracking-wider border-b border-gray-800">
                      <th className="p-4 font-semibold">Username</th>
                      <th className="p-4 font-semibold">Email</th>
                      <th className="p-4 font-semibold text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-800">
                    {users && users.length > 0 ? (
                      users.map((user) => (
                        <tr key={user._id} className="hover:bg-gray-800/50 transition-colors">
                          <td className="p-4 flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-gray-700 overflow-hidden flex items-center justify-center text-xs font-bold shrink-0">
                              {user.profileImage ? (
                                <img src={user.profileImage} alt={user.name} className="w-full h-full object-cover" />
                              ) : (
                                user.name ? user.name[0].toUpperCase() : 'U'
                              )}
                            </div>
                            <span className="font-medium text-white">{user.name}</span>
                          </td>
                          <td className="p-4 text-gray-300">{user.email}</td>
                          <td className="p-4 text-right">
                            <div className="flex justify-end gap-2">
                              <button
                                onClick={() => openEditModal(user)}
                                className="text-sm bg-gray-800 hover:bg-gray-700 text-green-400 px-3 py-1.5 rounded transition-colors border border-gray-700 cursor-pointer"
                              >
                                Edit
                              </button>
                              <button
                                onClick={() => openDeleteModal(user)}
                                className="text-sm bg-gray-800 hover:bg-red-900/30 text-red-400 px-3 py-1.5 rounded transition-colors border border-gray-700 hover:border-red-900 cursor-pointer"
                              >
                                Delete
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="3" className="p-8 text-center text-gray-500">
                          No users found.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            )}
          </div>

        </div>

        {/* --- Modals --- */}

        {/* ADD USER MODAL */}
        {isAddModalOpen && (
          <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50 backdrop-blur-sm">
            <div className="bg-gray-900 border border-gray-700 rounded-lg shadow-2xl w-full max-w-md p-6">
              <h2 className="text-xl font-bold mb-4 text-white">Create New User</h2>

              <form onSubmit={createNewUser} className="space-y-4">
                <div>
                  <label className="block text-gray-400 text-sm mb-1">Name</label>
                  <input
                    type="text"
                    value={userForm.name}
                    onChange={(e) => setUserForm({ ...userForm, name: e.target.value })}
                    className="w-full bg-black border border-gray-700 rounded p-2.5 text-white focus:border-green-500 focus:outline-none"
                   
                  />
                </div>
                <div>
                  <label className="block text-gray-400 text-sm mb-1">Email</label>
                  <input
                    type="email"
                    value={userForm.email}
                    onChange={(e) => setUserForm({ ...userForm, email: e.target.value })}
                    className="w-full bg-black border border-gray-700 rounded p-2.5 text-white focus:border-green-500 focus:outline-none"
                   
                  />
                </div>
                <div>
                  <label className="block text-gray-400 text-sm mb-1">Password</label>
                  <input
                    type="password"
                    value={userForm.password}
                    onChange={(e) => setUserForm({ ...userForm, password: e.target.value })}
                    className="w-full bg-black border border-gray-700 rounded p-2.5 text-white focus:border-green-500 focus:outline-none"
                    
                  />
                </div>

                {validationError && (
                  <p className="text-red-400 text-sm bg-red-900/20 p-2 rounded">{validationError}</p>
                )}

                <div className="flex justify-end gap-3 mt-6">
                  <button
                    type="button"
                    onClick={() => setIsAddModalOpen(false)}
                    className="text-gray-300 hover:text-white px-4 py-2 hover:bg-gray-800 rounded transition-colors cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="bg-green-600 hover:bg-green-500 text-white px-6 py-2 rounded font-medium transition-colors cursor-pointer"
                  >
                    Create User
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* EDIT USER MODAL */}
        {isEditModalOpen && (
          <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50 backdrop-blur-sm">
            <div className="bg-gray-900 border border-gray-700 rounded-lg shadow-2xl w-full max-w-md p-6">
              <h2 className="text-xl font-bold mb-4 text-white">Edit User</h2>

              <form onSubmit={updateUser} className="space-y-4">
                <div>
                  <label className="block text-gray-400 text-sm mb-1">Name</label>
                  <input
                    type="text"
                    value={editUserForm.name}
                    onChange={(e) => setEditUserForm({ ...editUserForm, name: e.target.value })}
                    className="w-full bg-black border border-gray-700 rounded p-2.5 text-white focus:border-green-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-gray-400 text-sm mb-1">Email</label>
                  <input
                    type="email"
                    value={editUserForm.email}
                    onChange={(e) => setEditUserForm({ ...editUserForm, email: e.target.value })}
                    className="w-full bg-black border border-gray-700 rounded p-2.5 text-white focus:border-green-500 focus:outline-none"
                  />
                </div>

                {validationError && (
                  <p className="text-red-400 text-sm bg-red-900/20 p-2 rounded">{validationError}</p>
                )}

                <div className="flex justify-end gap-3 mt-6">
                  <button
                    type="button"
                    onClick={() => setIsEditModalOpen(false)}
                    className="text-gray-300 hover:text-white px-4 py-2 hover:bg-gray-800 rounded transition-colors cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="bg-green-600 hover:bg-green-500 text-white px-6 py-2 rounded font-medium transition-colors cursor-pointer"
                  >
                    Save Changes
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* DELETE CONFIRMATION MODAL */}
        {isDeleteModalOpen && (
          <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50 backdrop-blur-sm">
            <div className="bg-gray-900 border border-gray-700 rounded-lg shadow-2xl w-full max-w-sm p-6 text-center">
              <h2 className="text-xl font-bold mb-2 text-white">Delete User?</h2>
              <p className="text-gray-400 mb-6">
                Are you sure you want to delete <span className="text-white font-semibold">{userToDelete?.name}</span>?
                This action cannot be undone.
              </p>

              <div className="flex justify-center gap-4">
                <button
                  onClick={() => setIsDeleteModalOpen(false)}
                  className="bg-gray-800 hover:bg-gray-700 text-white px-6 py-2 rounded transition-colors border border-gray-700 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  onClick={confirmDelete}
                  className="bg-red-600 hover:bg-red-500 text-white px-6 py-2 rounded font-medium transition-colors cursor-pointer"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </>
  );
}

export default AdminDashboard;
