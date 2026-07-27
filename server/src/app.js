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

app.use('/api/v1/users', userRouter)
app.use('/api/v1/requests', requestRouter)

export default app
