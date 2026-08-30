import { Router } from 'express'

import verifyJWT from '../middlewares/auth.middleware.js'
import {
  createDM,
  createGroup,
  blockDM,
  unblockDM
} from '../controllers/chat.controller.js'

const router = Router()

router.route('/dm').post(verifyJWT, createDM)
router.route('/group').post(verifyJWT, createGroup)

router.route('/block').post(verifyJWT, blockDM)
router.route('/unblock').post(verifyJWT, unblockDM)

export default router
