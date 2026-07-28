import { Router } from 'express'

import verifyJWT from '../middlewares/auth.middleware.js'
import {
  createDM,
  createGroup
} from '../controllers/chat.controller.js'

const router = Router()

router.route('/createDM').post(verifyJWT, createDM)
router.route('/createGroup').post(verifyJWT, createGroup)

export default router
