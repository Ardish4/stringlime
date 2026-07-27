import { Router } from 'express'

import {
  loginUser,
  registerUser,
  logoutUser,
  updateAvatar,
  deleteAvatar,
  updateDisplayName,
  updateDescription,
  searchUserByUsername
} from '../controllers/user.controller.js'
import verifyJWT from '../middlewares/auth.middleware.js'
import upload from '../middlewares/multer.middleware.js'

const router = Router()

router.route('/register').post(upload.single('avatar'), registerUser)
router.route('/login').post(loginUser)
router.route('/logout').post(verifyJWT, logoutUser)
router.route('/update/avatar').patch(verifyJWT, upload.single('avatar'), updateAvatar)
router.route('/delete/avatar').delete(verifyJWT, deleteAvatar)
router.route('/update/displayName').patch(verifyJWT, updateDisplayName)
router.route('/update/description').patch(verifyJWT, updateDescription)
router.route('/search').get(searchUserByUsername)

export default router
