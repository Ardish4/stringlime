import dotenv from 'dotenv'
import path from 'path'
import { fileURLToPath } from 'url'
import http from 'http'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
dotenv.config({ path: path.resolve(__dirname, '../.env') })

import connectDB from './utils/db.js'
import app from './app.js'
import { initializeSocket } from './socket.js'

const PORT = process.env.PORT || 3000

const server = http.createServer(app)

initializeSocket(server)

connectDB()
.then(() => {
  server.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`)
  })
})
.catch((err) => {
  console.error('Failed to connect to the database:', err)
})
