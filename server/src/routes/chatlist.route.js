import { Router } from 'express'

import verifyJWT from '../middlewares/auth.middleware.js'
import {
  addChat,
  removeChat
} from '../controllers/chatlist.controller.js'

const router = Router()

router.route('/add').post(verifyJWT, addChat)
router.route('/remove').post(verifyJWT, removeChat)

export default router
