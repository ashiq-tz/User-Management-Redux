import jwt from 'jsonwebtoken'
import User from '../models/UserSchema.js'

export const checkAuth = async (req, res, next) => {
    try {

        const token = req.cookies.token 

        if (!token) {
            return res.status(401).json({ message: 'Not authorized, no token' })
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET)

        const user = await User.findOne({ _id: decoded.id, isDeleted: false }).select("-password")
        if (!user) {
            return res.status(404).json({ message: "User not found" })
        }

        req.user = user

        next()

    } catch (error) {
        return res.status(401).json({ message: "Not authorized or token expired" })
    }
}