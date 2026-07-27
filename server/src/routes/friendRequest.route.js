import { Router } from 'express'

import verifyJWT from '../middlewares/auth.middleware.js'
import {
  sendFriendRequest,
  getPendingRequest,
  acceptFriendRequest,
  rejectFriendRequest
} from '../controllers/friendRequest.controller.js'

const router = Router()

router.route('/send').post(verifyJWT, sendFriendRequest)
router.route('/pending').get(verifyJWT, getPendingRequest)
router.route('/accept').post(verifyJWT, acceptFriendRequest)
router.route('/reject').post(verifyJWT, rejectFriendRequest)

export default router
