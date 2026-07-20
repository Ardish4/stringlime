import dotenv from 'dotenv'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
dotenv.config({ path: path.resolve(__dirname, '../.env') })

import connectDB from './utils/db.js'
import app from './app.js'

const PORT = process.env.PORT || 3000

connectDB()
.then(() => {
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server is running on port ${PORT}`)
  })
})
.catch((err) => {
  console.error('Failed to connect to the database:', err)
})
