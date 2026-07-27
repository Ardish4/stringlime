import { Router } from 'express'

import verifyJWT from '../middlewares/auth.middleware.js'
import {

} from '../controllers/chat.controller.js'

const router = Router()

// router.route('/create').post(verifyJWT, )

export default router
