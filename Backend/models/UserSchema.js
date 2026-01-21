import mongoose from "mongoose";

const User = new mongoose.Schema({
    name: {
        type: String,
        required: true,
      },
      email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true
      },
      password: {
        type: String,
        required: true
      },
      profileImage: {
        type: String,
        default: '' 
      },
      isAdmin:{
        type:Boolean,
        default:false,
      },
      isDeleted:{
        type:Boolean,
        default:false,
      }
},{timestamps:true})

export default mongoose.model('User', User)