import express from 'express'
import adminController from '../controllers/adminController.js'
import { verifyAdminToken, adminOnly } from '../middlewares/adminAuth.js'

const router = express.Router()

router.post('/logout', verifyAdminToken, adminController.adminLogout)

router.use(verifyAdminToken, adminOnly)

router.get('/users', adminController.getUsers)
router.post('/add', adminController.createUser)
router.get('/users/search', adminController.searchUsers)
router.put('/users/:id', adminController.editUser)
router.delete('/users/:id', adminController.deleteUser)

router.get('/profile',verifyAdminToken, adminController.getProfile)

export default router