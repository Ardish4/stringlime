import Message from '../models/message.model.js'
import Chat from '../models/chat.model.js'
import asyncHandler from '../utils/asyncHandler.js'
import ApiResponse from '../utils/ApiResponse.js'
import ApiError from '../utils/ApiError.js'

export const getMessages = asyncHandler(async (req, res) => {
  const { chatId } = req.params

  if (!chatId) {
    throw new ApiError(400, "Chat ID is required")
  }

  // Check if chat exists and user is a participant
  const chat = await Chat.findById(chatId)
  if (!chat) {
    throw new ApiError(404, "Chat not found")
  }

  const isParticipant = chat.participants.some(
    p => p.toString() === req.user._id.toString()
  )

  if (!isParticipant) {
    throw new ApiError(403, "You are not a participant of this chat")
  }

  // Fetch messages
  const messages = await Message.find({ chatId })
    .populate('sender', 'username displayName avatar')
    .sort({ createdAt: 1 })

  return res.status(200).json(
    new ApiResponse(200, messages, "Messages fetched successfully")
  )
})

export const sendMessage = asyncHandler(async (req, res) => {
  const { chatId } = req.params
  const { content } = req.body

  if (!chatId || !content) {
    throw new ApiError(400, "Chat ID and content are required")
  }

  const chat = await Chat.findById(chatId)
  if (!chat || chat.block) {
    throw new ApiError(404, "Chat not found or blocked")
  }

  const isParticipant = chat.participants.some(
    p => p.toString() === req.user._id.toString()
  )

  if (!isParticipant) {
    throw new ApiError(403, "You are not a participant of this chat")
  }

  const newMessage = await Message.create({
    sender: req.user._id,
    chatId,
    content: content.trim()
  })

  const populatedMessage = await Message.findById(newMessage._id).populate(
    'sender',
    'username displayName avatar'
  )

  chat.lastMessage = newMessage._id
  await chat.save()

  return res.status(201).json(
    new ApiResponse(201, populatedMessage, "Message sent successfully")
  )
})
