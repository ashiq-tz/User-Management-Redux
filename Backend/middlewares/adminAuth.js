import jwt from 'jsonwebtoken'
import User from '../models/UserSchema.js'

export const verifyAdminToken = async (req, res, next) => {
    try {
        const token = req.cookies.admin_token

        if (!token) {
            return res.status(401).json({ message: 'Not authorized, no admin token' })
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET)

        const user = await User.findOne({ _id: decoded.id, isDeleted: false }).select("-password")
        if (!user || !user.isAdmin) {
            return res.status(403).json({ message: "Admin Access Only" })
        }

        req.user = user
        next()

    } catch (error) {
        return res.status(401).json({ message: "Not authorized or token expired" })
    }
}

export const adminOnly = (req, res, next) => {
    if (!req.user || !req.user.isAdmin) {
        return res.status(403).json({ message: 'Admin Access Only' })
    }
    next()
}