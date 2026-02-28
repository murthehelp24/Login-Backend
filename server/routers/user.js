import express from 'express'
import { list, remove, update } from '../controllers/user.controller.js'
import { auth } from '../middleware/auth.middleware.js'

const router = express.Router()

router.get('/users', auth, list)
router.patch('/users/:id', auth, update)
router.delete('/users/:id',auth, remove)

export default router