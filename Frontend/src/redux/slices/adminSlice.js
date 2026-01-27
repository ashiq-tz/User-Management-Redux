import { createSlice, createAsyncThunk } from "@reduxjs/toolkit"
import axios from "axios"

axios.defaults.withCredentials = true
axios.defaults.baseURL = import.meta.env.VITE_API_URL || 'http://localhost:3000'

export const loginAdmin = createAsyncThunk(
    'admin/loginAdmin',
    async ({ email, password }, { rejectWithValue }) => {
      try {
        const res = await axios.post('/api/users/login', { email, password })
        return res.data.user
      } catch (error) {
        return rejectWithValue(error.response?.data?.message || 'Admin login failed')
      }
    }
)

export const fetchUsers = createAsyncThunk(
    'admin/fetchUsers',
    async (_, { rejectWithValue }) => {
        try {
            const res = await axios.get('/api/admin/users')
            return res.data.users
        } catch (error) {
            return rejectWithValue(error.response?.data?.message || 'Fethc users failed')
        }
    }
)

export const createUser = createAsyncThunk(
    'admin/createUser',
    async ({ name, email, password }, { rejectWithValue }) => {
        try {
            const res = await axios.post('/api/admin/add', { name, email, password })
            return res.data
        } catch (error) {
            return rejectWithValue(error.response?.data?.message || 'create user failed')
        }
    }
)

export const editUser = createAsyncThunk(
    'admin/editUser',
    async ({ id, data }, { rejectWithValue }) => {
        try {
            const res = await axios.put(`/api/admin/users/${id}`, data)
            return { id, ...data }
        } catch (error) {
            return rejectWithValue(error.response?.data?.message || 'edit user failed')
        }
    }
)

export const deleteUser = createAsyncThunk(
    'admin/deleteUser',
    async (id, { rejectWithValue }) => {
        try {
            await axios.delete(`/api/admin/users/${id}`)
            return id
        } catch (error) {
            return rejectWithValue(error.response?.data?.message || 'delete user failed')
        }
    }
)

export const searchUsers = createAsyncThunk(
    'admin/searchUsers',
    async (q, { rejectWithValue }) => {
        try {
            const res = await axios.get(`/api/admin/users/search?q=${encodeURIComponent(q)}`)
            return res.data
        } catch (error) {
            return rejectWithValue(error.response?.data?.message || 'Search failed')
        }
    }
)

export const fetchAdminProfile = createAsyncThunk(
    'admin/fetchAdminProfile',
    async(_,{rejectWithValue}) => {
        try {
            const res = await axios.get('/api/admin/profile')
            return res.data
        } catch (error) {
            return rejectWithValue(error.response?.data?.message || 'Fetch admin profile failed')
        }
    }
)

export const logoutAdmin = createAsyncThunk(
    'admin/logoutAdmin',
    async (_, { rejectWithValue }) => {
      try {
        await axios.post('/api/admin/logout')
        return true
      } catch (error) {
        return rejectWithValue(error.response?.data?.message || 'Admin logout failed')
      }
    }
)

const adminSlice = createSlice({
    name: 'admin',
    initialState: {
        users: [],
        adminUser: null,
        loading: false,
        authLoading: false,
        error: null
    },
    reducers: {
        clearAdminError: (state) => {
            state.error = null
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(loginAdmin.pending, (state) => {
                state.loading = true
                state.error = null
            })
            .addCase(loginAdmin.fulfilled, (state,action) => {
                state.loading = false
                state.adminUser = action.payload
                state.error = null
            })
            .addCase(loginAdmin.rejected, (state,action) => {
                state.loading = false
                state.error = action.payload
            })

            .addCase(fetchUsers.pending, (state) => {
                state.loading = true
                state.error = null
            })
            .addCase(fetchUsers.fulfilled, (state, action) => {
                state.loading = false
                state.users = action.payload
            })
            .addCase(fetchUsers.rejected, (state, action) => {
                state.loading = false
                state.error = action.payload
            })

            .addCase(createUser.pending, (state) => {
                state.loading = true
                state.error = null
            })
            .addCase(createUser.fulfilled, (state, action) => {
                state.loading = false
                state.users.push(action.payload)
            })
            .addCase(createUser.rejected, (state, action) => {
                state.loading = false
                state.error = action.payload
            })

            .addCase(editUser.pending, (state) => {
                state.loading = true
                state.error = null
            })
            .addCase(editUser.fulfilled, (state, action) => {
                state.loading = false
                const updatedUser = action.payload;
                state.users = state.users.map(u =>
                    (u._id === updatedUser.id || u.id === updatedUser.id) ? { ...u, ...updatedUser } : u)
            })
            .addCase(editUser.rejected, (state, action) => {
                state.loading = false
                state.error = action.payload
            })

            .addCase(deleteUser.fulfilled, (state, action) => {
                const id = action.payload
                state.users = state.users.filter(u => (u._id !== id && u.id !== id))
            })
            .addCase(deleteUser.rejected, (state, action) => {
                state.error = action.payload
            })

            .addCase(searchUsers.pending, (state) => {
                state.loading = true
                state.error = null
            })
            .addCase(searchUsers.fulfilled, (state, action) => {
                state.loading = false
                state.users = action.payload
            })
            .addCase(searchUsers.rejected, (state, action) => {
                state.loading = false
                state.error = action.payload
            })

            .addCase(fetchAdminProfile.pending, (state) => {
                state.authLoading = true
                state.error = null
              })
              .addCase(fetchAdminProfile.fulfilled, (state, action) => {
                state.authLoading = false
                state.adminUser = action.payload
              })
              .addCase(fetchAdminProfile.rejected, (state, action) => {
                state.authLoading = false
                state.adminUser = null
              })

            .addCase(logoutAdmin.fulfilled, (state,action) => {
                state.adminUser = null
            })

    }
})

export const { clearAdminError } = adminSlice.actions
export default adminSlice.reducer