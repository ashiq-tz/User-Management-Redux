import Users from '../models/UserSchema.js'
import bcrypt from 'bcryptjs'

const getUsers = async (req, res) => {
    try {
        const users = await Users.find({ isDeleted: false, isAdmin: false }).select('-password')
        if (users.length > 0) {
            return res.status(200).json({ users, message: 'fetched users' })
        } else {
            return res.status(404).json({ message: 'No users found' })
        }

    } catch (error) {
        return res.status(500).json({ message: 'Internal Server error ' })
    }
}

const createUser = async (req, res) => {
    try {
        const { name, email, password } = req.body
        if (!name || !email || !password) {
            return res.status(400).json({ message: 'All fields are required' })
        }

        const exists = await Users.findOne({ email: email })
        if (exists) {
            return res.status(400).json({ message: 'User alreaady exists' })
        }

        const hashedPassword = await bcrypt.hash(password, 10)

        const user = await Users.create({
            name,
            email,
            password: hashedPassword
        })

        res.status(201).json({
            id: user._id,
            name: user.name,
            email: user.email
        })

    } catch (error) {
        console.error(error)
        res.status(500).json({ message: 'internal server errorrr' })
    }
}

const editUser = async (req, res) => {
    try {
        const { id } = req.params
        const { name, email } = req.body

        const user = await Users.findById(id)
        if (!user) {
            return res.status(404).json({ message: 'User not found' })
        }

        if (email) {
            const emailExists = await Users.findOne({ email, _id: { $ne: user._id } })
            if (emailExists) {
                return res.status(400).json({ message: 'Email already in use' })
            }
        }

        user.name = name || user.name
        user.email = email || user.email

        await user.save()

        res.status(200).json({
            id: user._id,
            name: user.name,
            email: user.email
        });

    } catch (error) {
        res.status(400).json({ message: 'server error' })
    }
}

const deleteUser = async (req, res) => {
    try {
        const { id } = req.params
        const user = await Users.findById(id)
        if (!user) {
            return res.status(404).json({ message: 'User not found' })
        }

        user.isDeleted = true
        await user.save()

        res.status(200).json({
            id: user._id,
            message: 'user deleted'
        })

    } catch (error) {
        res.status(400).json({ message: 'server error' })
    }
}

const searchUsers = async (req, res) => {
    try {
        const keyword = req.query.q;

        if (!keyword) {
            return res.status(400).json({ message: "Search query is required" });
        }

        const users = await Users.find({
            isDeleted: false,
            isAdmin: false,
            $or: [
                { name: { $regex: keyword, $options: "i" } },
                { email: { $regex: keyword, $options: "i" } },
            ],
        }).select("-password");

        res.status(200).json(users);
    } catch (error) {
        res.status(500).json({ message: "Server error" });
    }
}

const getProfile = async (req,res) => {
    return res.status(200).json(req.user)
}

const adminLogout = (req, res) => {
    const cookieOptions = {
        httpOnly: true,
        secure: false,
        sameSite: 'strict'
    }
    
    res.clearCookie('admin_token', cookieOptions)
    return res.status(200).json({ message: 'Admin logged out successfully' })
}

export default {
    getUsers,
    createUser,
    editUser,
    deleteUser,
    searchUsers,
    adminLogout,
    getProfile
}


