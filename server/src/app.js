import express from 'express'
import cors from 'cors'
import cookieParser from 'cookie-parser'

const app = express()

app.use(cors({
  origin: process.env.CORS_ORIGIN?.split(','),
  credentials: true
}))
app.use(express.json({ limit: '10mb' }))
app.use(express.urlencoded({ extended: true, limit: '10mb' }))
app.use(cookieParser())

import userRouter from './routes/user.route.js'
import requestRouter from './routes/friendRequest.route.js'
import chatlistRouter from './routes/chatlist.route.js'
import chatRouter from './routes/chat.route.js'
import messageRouter from './routes/message.route.js'

app.use('/api/v1/users', userRouter)
app.use('/api/v1/requests', requestRouter)
app.use('/api/v1/chatlist', chatlistRouter)
app.use('/api/v1/chat', chatRouter)
app.use('/api/v1/messages', messageRouter)

export default app
