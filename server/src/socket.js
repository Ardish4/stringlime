import { Server } from 'socket.io'
import jwt from 'jsonwebtoken'
import User from './models/user.model.js'
import Chat from './models/chat.model.js'
import Message from './models/message.model.js'

let io
const onlineUsers = new Map()

export const initializeSocket = (server) => {
  io = new Server(server, {
    cors: {
      origin: process.env.CORS_ORIGIN?.split(',').map((s) => s.trim()),
      credentials: true,
    }
  })

  // 1. Socket Authentication Middleware
  io.use(async (socket, next) => {
    try {
      // Extract token from handshake auth or cookies
      const token =
        socket.handshake.auth?.token ||
        socket.handshake.headers?.cookie
          ?.split('; ')
          .find((row) => row.startsWith('accessToken='))
          ?.split('=')[1]

      if (!token) {
        return next(new Error('Authentication error: Token missing'))
      }

      const decodedToken = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET)
      const user = await User.findById(decodedToken?._id).select('-password -refreshToken')

      if (!user) {
        return next(new Error('Authentication error: User not found'))
      }

      socket.user = user
      next()
    }
    catch (error) {
      return next(new Error('Authentication error: Invalid token'))
    }
  })

  // 2. Real-time Events Handler
  io.on('connection', (socket) => {
    console.log(`⚡ User connected: ${socket.user.username} (${socket.id})`)

    const userId = socket.user._id.toString()

    // Add to online users
    onlineUsers.set(userId, (onlineUsers.get(userId) || 0) + 1)

    if (onlineUsers.get(userId) === 1) {
      io.emit('user_online', userId)
    }

    // Send initial list of online users
    socket.emit('online_users', Array.from(onlineUsers.keys()))

    // Join a personal room for targeted user events/notifications
    socket.join(userId)

    // Join a specific chat room (Direct Message or Group Chat)
    socket.on('join_chat', (chatId) => {
      socket.join(chatId)
      console.log(`User ${socket.user.username} joined room: ${chatId}`)
    })

    // Leave a chat room
    socket.on('leave_chat', (chatId) => {
      socket.leave(chatId)
      console.log(`User ${socket.user.username} left room: ${chatId}`)
    })

    // Handle sending real-time message
    socket.on('send_message', async ({ chatId, content }) => {
      try {
        if (!chatId || !content?.trim()) return

        // Verify chat exists and is not blocked
        const chat = await Chat.findById(chatId)
        if (!chat || chat.block) {
          socket.emit('error', { message: 'Chat is blocked or does not exist.' })
          return
        }

        // Verify user is a participant of this chat
        const isParticipant = chat.participants.some(
          (p) => p.toString() === socket.user._id.toString()
        )
        if (!isParticipant) {
          socket.emit('error', { message: 'You are not a member of this chat.' })
          return
        }

        // Create & save message
        const newMessage = await Message.create({
          sender: socket.user._id,
          chatId,
          content: content.trim(),
        })

        // Populate sender details for frontend consumption
        const populatedMessage = await Message.findById(newMessage._id).populate(
          'sender',
          'username avatar displayName'
        )

        // Update lastMessage in the chat
        chat.lastMessage = newMessage._id
        await chat.save()

        // Broadcast new message to all participants in the chat room
        io.to(chatId).emit('receive_message', populatedMessage)
      } catch (err) {
        console.error('Error handling send_message:', err)
        socket.emit('error', { message: 'Failed to send message.' })
      }
    })

    // Typing Indicators
    socket.on('typing', (chatId) => {
      socket.in(chatId).emit('typing', { chatId, username: socket.user.username })
    })

    socket.on('stop_typing', (chatId) => {
      socket.in(chatId).emit('stop_typing', { chatId, username: socket.user.username })
    })

    // Handle Disconnect
    socket.on('disconnect', () => {
      console.log(`🔥 User disconnected: ${socket.user.username}`)

      const userId = socket.user._id.toString()
      const count = (onlineUsers.get(userId) || 1) - 1
      if (count <= 0) {
        onlineUsers.delete(userId)
        io.emit('user_offline', userId)
      } else {
        onlineUsers.set(userId, count)
      }
    })
  })

  return io
}

export const getIO = () => {
  if (!io) {
    throw new Error('Socket.io is not initialized!')
  }
  return io
}
