import { Router } from 'express'

import verifyJWT from '../middlewares/auth.middleware.js'
import {
  createDM,
  createGroup
} from '../controllers/chat.controller.js'

const router = Router()

router.route('/dm').post(verifyJWT, createDM)
router.route('/group').post(verifyJWT, createGroup)

export default router
