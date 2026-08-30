import User from '../models/user.model.js'
import Chat from '../models/chat.model.js'
import Chatlist from '../models/chatlist.model.js'
import Message from '../models/message.model.js'
import asyncHandler from '../utils/asyncHandler.js'
import ApiResponse from '../utils/ApiResponse.js'
import ApiError from '../utils/ApiError.js'
import uploadOnCloudinary from '../utils/cloudinary.js'

export const addChat = asyncHandler(async (req, res) => {
  const { chatId } = req.body

  if (!chatId) {
    throw new ApiError("ChatId is required")
  }

  const updatedChatlist = await Chatlist.findOneAndUpdate(
    { userId: req.user._id },
    { $addToSet: { chats: chatId } },
    { returnDocument: "after", upsert: true }
  ).populate({
    path: 'chats',
    populate: {
      path: 'lastMessage participants',
      select: 'content username avatar'
    }
  })

  return res
    .status(200)
    .json(
      new ApiResponse(200, updatedChatlist, "Chat added to chatlist successfully")
    )
})

export const removeChat = asyncHandler(async (req, res) => {
  const { chatId } = req.body

  if (!chatId) {
    throw new ApiError("ChatId is required")
  }

  const updatedChatlist = await Chatlist.findOneAndUpdate(
    { userId: req.user._id },
    { $pull: { chats: chatId } },
    { returnDocument: "after" }
  ).populate({
    path: 'chats',
    populate: {
      path: 'lastMessage participants',
      select: 'content username avatar'
    }
  })

  if (!updatedChatlist) {
    throw new ApiError(404, "Chatlist not found for this user")
  }

  return res
    .status(200)
    .json(new ApiResponse(200, updatedChatlist, "Chat removed from chatlist successfully"))
})

export const getChats = asyncHandler(async (req, res) => {
  const chatlist = await Chatlist.findOne({ userId: req.user._id }).populate({
    path: 'chats',
    populate: {
      path: 'lastMessage participants',
      select: 'content username avatar displayName'
    }
  })

  return res.status(200).json(
    new ApiResponse(200, chatlist, "chats fetched")
  )
})
