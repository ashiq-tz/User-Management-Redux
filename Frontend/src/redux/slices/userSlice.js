import { createSlice, createAsyncThunk } from "@reduxjs/toolkit"
import axios from "axios"

axios.defaults.withCredentials = true
axios.defaults.baseURL = import.meta.env.VITE_API_URL || 'http://localhost:3000'

export const signupUser = createAsyncThunk(
    'user/signup',
    async (formData, { rejectWithValue }) => {
        try {
            const res = await axios.post('/api/users/signup', formData)
            return res.data
        } catch (error) {
            return rejectWithValue(error.response?.data?.message || "User signup failed")
        }
    }
)

export const loginUser = createAsyncThunk(
    'user/loginUser',
    async ({ email, password }, { rejectWithValue }) => {
        try {
            const res = await axios.post('/api/users/login', { email, password })
            return res.data.user
        } catch (error) {
            return rejectWithValue(error.response?.data?.message || "User login failed")
        }
    }
)

export const logoutUser = createAsyncThunk(
    "user/logout",
    async (_, { rejectWithValue }) => {
        try {
            await axios.post("/api/users/logout")
            return true
        } catch (error) {
            return rejectWithValue(error.response?.data?.message || "Logout failed");
        }
    }
)

export const fetchUserProfile = createAsyncThunk(
    'user/fetchProfile',
    async (_, { rejectWithValue }) => {
        try {
            const res = await axios.get('/api/users/profile')
            return res.data
        } catch (error) {
            return rejectWithValue(error.response?.data?.message || 'Fetch profile failed')
        }
    }
)

export const uploadProfileImage = createAsyncThunk(
    'user/uploadImage',
    async (file, { rejectWithValue }) => {
        try {
            const form = new FormData()
            form.append('image', file)
            const res = await axios.post('/api/users/profile-image', form)
            // return res.data.profileImage
            return res.data
        } catch (error) {
            return rejectWithValue(error.response?.data?.message || 'Image upload failed')
        }
    }
)

export const updateUserProfile = createAsyncThunk(
    "user/updateProfile",
    async (formData, { rejectWithValue }) => {
        try {
            const res = await axios.put("/api/users/profile", formData)
            return res.data
        } catch (error) {
            return rejectWithValue("Failed to update profile")
        }
    }
)

const userSlice = createSlice({
    name: 'user',
    initialState: {
        user: null,
        loading: false,
        error: null
    },
    reducers: {
        setUser: (state, action) => {
            state.user = action.payload
        },
        clearError: (state) => {
            state.error = null
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(signupUser.pending, (state) => {
                state.error = null
            })
            .addCase(signupUser.fulfilled, (state) => {
                state.loading = false
            })
            .addCase(signupUser.rejected, (state, action) => {
                state.loading = false,
                    state.error = action.payload
            })

            .addCase(loginUser.pending, (state) => {
                state.error = null
            })
            .addCase(loginUser.fulfilled, (state, action) => {
                state.loading = false
                state.user = action.payload
            })
            .addCase(loginUser.rejected, (state, action) => {
                state.loading = false,
                    state.error = action.payload
            })

            .addCase(fetchUserProfile.pending, (state) => {
                state.loading = true,
                    state.error = null
            })
            .addCase(fetchUserProfile.fulfilled, (state, action) => {
                state.loading = false,
                    state.user = action.payload
            })
            .addCase(fetchUserProfile.rejected, (state, action) => {
                state.loading = false
                state.user = null
            })

            .addCase(updateUserProfile.pending, (state) => {
                state.loading = true,
                    state.error = null
            })
            .addCase(updateUserProfile.fulfilled, (state, action) => {
                state.loading = false,
                    state.user = action.payload
            })
            .addCase(updateUserProfile.rejected, (state, action) => {
                state.loading = false,
                    state.error = action.payload
            })

            .addCase(logoutUser.fulfilled, (state) => {
                state.user = null
                state.loading = false
                state.error = null
            })

            // .addCase(uploadProfileImage.fulfilled, (state,action) => {
            //     if(state.user) state.user.profileImage = action.payload
            // })
            // .addCase(uploadProfileImage.rejected, (state,action) => {
            //     state.error = action.payload
            // })

            .addCase(uploadProfileImage.pending, (state) => {
                state.loading = true
                state.error = null
            })
            .addCase(uploadProfileImage.fulfilled, (state, action) => {
                state.loading = false
                state.user = action.payload
                state.error = null
            })
            .addCase(uploadProfileImage.rejected, (state, action) => {
                state.loading = false
                state.error = action.payload
            })
    }
})

export const { setUser, clearError } = userSlice.actions
export default userSlice.reducer
