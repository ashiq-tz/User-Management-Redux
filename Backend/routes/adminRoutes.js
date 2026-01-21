import express from 'express'
import adminController from '../controllers/adminController.js'
import { checkAuth } from '../middlewares/userAuth.js'
import { adminOnly } from '../middlewares/adminAuth.js'

const router = express.Router()

router.use(checkAuth, adminOnly)

router.get('/users', adminController.getUsers)
router.post('/add', adminController.createUser)
router.get('/users/search', adminController.searchUsers)
router.put('/users/:id', adminController.editUser)
router.delete('/users/:id', adminController.deleteUser)

export default router