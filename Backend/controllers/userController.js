import User from '../models/UserSchema.js'
import jwt from 'jsonwebtoken'
import bcrypt from 'bcryptjs'

const signup = async (req, res) => {
    try {

        const { name, email, password } = req.body

        if (!name || !email || !password) {
            return res.status(400).json({ message: 'All fields are required' })
        }

        const existingUser = await User.findOne({ email: email })
        if (existingUser) {
            return res.status(403).json({ message: "Email already exists" })
        }

        const hashedPassword = await bcrypt.hash(password,10)

        const user = await User.create({
            name: name,
            email: email,
            password: hashedPassword
        })

        return res.status(201).json({message: 'Signup successfully'})

    } catch (error) {
        console.error(error)
        res.status(500).json({message: 'Server error'})
    }
}

const login = async (req,res) => {
    try {
        const {email,password} = req.body

        const user = await User.findOne({ email })
        if (!user) {
            return res.status(404).json({ message: 'User not found!!' })
        }

        const isMatch = await bcrypt.compare(password, user.password)
        if(!isMatch){
            return res.status(401).json({message: 'Invalid Credentials'})
        }

        const token = jwt.sign(
            {id: user._id},
            process.env.JWT_SECRET,
            {expiresIn: '1d'}
        )

        const cookieName = user.isAdmin ? 'admin_token' : 'token'

        res.cookie(cookieName, token, {
            httpOnly: true,
            secure: false, // Ensure this matches your env (false for localhost)
            sameSite: 'strict',
            maxAge: 24 * 60 * 60 * 1000
        })

        res.status(200).json({
            message: "Login successful",
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                isAdmin: user.isAdmin
            }
        });

    } catch (error) {
        res.status(500).json({ message: "Server error" });
    }
}

const logout = (req, res) => {

    const cookieOptions = {
        httpOnly: true,
        secure: false,
        sameSite: 'strict'
    }
    
    res.clearCookie('token', cookieOptions)
    return res.status(200).json({ message: 'User logged out successfully' })
}

const getUser = async (req, res) => {
    res.status(200).json(req.user)
};


const uploadImage = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ message: "No file uploaded" });
        }

        // req.file.path is ALREADY the Cloudinary URL!
        req.user.profileImage = req.file.path
        await req.user.save()

        res.status(200).json({
            message: "Image uploaded successfully",
            user: req.user
        })

    } catch (error) {
        console.error("Upload Error:", error);
        res.status(500).json({ message: "Upload failed" });
    }
}

const updateProfile = async (req, res) => {
    try {
        const { name } = req.body
        if (!name) return res.status(400).json({ message: 'Name required' })

        req.user.name = name
        await req.user.save()

        const { _id, name: updatedName, email, isAdmin, profileImage } = req.user
        res.status(200).json({
            _id,
            name: updatedName,
            email,
            isAdmin,
            profileImage
        })
    } catch (err) {
        res.status(500).json({ message: 'Server error' })
    }
}


export default {
    signup,
    login,
    logout,
    getUser,
    uploadImage,
    updateProfile
}