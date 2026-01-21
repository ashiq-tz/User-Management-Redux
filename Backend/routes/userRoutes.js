import express from 'express'
import userController from '../controllers/userController.js'
import { checkAuth } from '../middlewares/userAuth.js'
import upload from '../middlewares/upload.js'

const router = express.Router()

router.post('/signup', userController.signup)
router.post('/login', userController.login)
router.post('/logout', checkAuth, userController.logout)

router.get('profile', checkAuth, userController.getUser)
router.post('/profile-image', checkAuth, upload.single('image'), userController.uploadImage)

export default router