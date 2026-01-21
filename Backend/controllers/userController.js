import User from '../models/UserSchema.js'
import jwt from 'jsonwebtoken'
import bcrypt from 'bcryptjs'

const signup = async (req,res) => {
    try {

        const {name,email,password} = req.body

        if (!name || !email || !password) { 
            return res.status(400).json({ message: 'All fields are required' })
        }

        const existingUser = await User.findOne({email:email})
        if(existingUser){
            return res.status(403).json({message: "Email already exists"})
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

        const user = await User.findOne({email})
        if(!user){
            return res.status(404).json({message: 'User not found!!'})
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

        res.cookie('token', token, {
            httpOnly: true,
            secure: false,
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

const logout = (req,res) => {
    res.clearCookie('token', {
        httpOnly: true,
        secure: false,
        sameSite: 'strict'
    })

    res.status(200).json({message: 'Logged out successfully'})
}

const getUser = async (req, res) => {
    res.status(200).json(req.user)
};
  

const uploadImage = async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ message: "No file uploaded" });
      }
  
      const result = await cloudinary.uploader.upload(req.file.path, {
        folder: "users",
      });
  
      req.user.profileImage = result.secure_url;
      await req.user.save();
  
      // remove temp file
      fs.unlinkSync(req.file.path);
  
      res.status(200).json({
        message: "Image uploaded successfully",
        profileImage: result.secure_url,
      });
    } catch (error) {
      console.error("Upload Error:", error);
      res.status(500).json({ message: "Upload failed" });
    }
}

export default {
    signup,
    login,
    logout,
    getUser,
    uploadImage
}