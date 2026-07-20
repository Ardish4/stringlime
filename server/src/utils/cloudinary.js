import dotenv from 'dotenv'
import path from 'path'
import { fileURLToPath } from 'url'
import { v2 as cloudinary } from 'cloudinary'
import fs from 'fs'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
dotenv.config({ path: path.resolve(__dirname, '../../.env') })

const cloudinaryConfig = {
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
  secure: true,
}

if (!cloudinaryConfig.cloud_name || !cloudinaryConfig.api_key || !cloudinaryConfig.api_secret) {
  throw new Error('Missing Cloudinary credentials. Check .env for CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, and CLOUDINARY_API_SECRET.')
}

cloudinary.config(cloudinaryConfig)

const uploadOnCloudinary = async (localFilePath) => {
  if (!localFilePath) return null

  const options = {
    resource_type: 'auto',
    use_filename: false,
    unique_filename: true,
    overwrite: false,
  }

  try {
    const result = await cloudinary.uploader.upload(localFilePath, options)
    
    if (fs.existsSync(localFilePath)) {
      fs.unlinkSync(localFilePath)
    }
    
    return result
  }
  catch (error) {
    console.error('Cloudinary upload error:', error)

    if (fs.existsSync(localFilePath)) {
      fs.unlinkSync(localFilePath)
    }

    throw new Error(error.message || 'Avatar upload failed')
  }
}

export default uploadOnCloudinary
