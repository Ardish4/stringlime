import User from '../models/user.model.js'
import Chat from '../models/chat.model.js'
import asyncHandler from '../utils/asyncHandler.js'
import ApiResponse from '../utils/ApiResponse.js'
import ApiError from '../utils/ApiError.js'
import uploadOnCloudinary from '../utils/cloudinary.js'

export const createDM = asyncHandler(async (req, res) => {
  const { userId } = req.body

  if (!userId) {
    throw new ApiError("Username is required")
  }

  const existingChat = await Chat.findOne({
    isGroup: false,
    $and: [
      { participants: { $elemMatch: { $eq: req.user._id } } },
      { participants: { $elemMatch: { $eq: userId } } }
    ]
  })

  if (existingChat) {
    return res.status(200).json(
      new ApiResponse(200, chat, "Chat retrieved")
    )
  }

  const newChat = await Chat.create({
    isGroup: false,
    participants: [req.user._id, userId]
  })

  return res.status(201).json(
    new ApiResponse(201, newChat, "DM created successfully")
  )
})

export const createGroup = asyncHandler(async (req, res) => {
  const { name, members } = req.body

  if (!members) {
    throw new ApiError(400, "Group chats require at least 1 member including you")
  }

  const allParticipants = [...members, req.user._id]

  const groupChat = await Chat.create({
    name,
    isGroup: true,
    participants: allParticipants,
    groupAdmin: req.user._id
  })

  return res.status(201).json(
    new ApiResponse(201, groupChat, "Group created successfully")
  )
})


