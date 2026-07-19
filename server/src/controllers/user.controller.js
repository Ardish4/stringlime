import User from '../models/user.model.js'
import asyncHandler from '../utils/asyncHandler.js'
import ApiResponse from '../utils/ApiResponse.js'
import ApiError from '../utils/ApiError.js'

const generateAccessAndRefreshTokens = async (userId) => {
  try {
    const user = await User.findById(userId)
    const accessToken = user.generateAccessToken()
    const refreshToken = user.generateRefreshToken()

    user.refreshToken = refreshToken
    await user.save({ validateBeforeSave: false })

    return { accessToken, refreshToken }
  }
  catch (error) {
    throw new ApiError(500, "Generation of Access & Refresh Token is failed")
  }
}

export const registerUser = asyncHandler( async (req, res) => {
  const { username, email, password } = req.body

  return res
  .status(201)
  .json(
    new ApiResponse(200, { username, email, password }, "User registered successful")
  )
})

export const loginUser = asyncHandler(async (req, res) => {
  const { username, email, password } = req.body

  if (
    [username, email, password].some((field) => field?.trim() === "")
  ) {
    throw new ApiError(400, "All fields are required")
  }

  const existedUser = await User.findOne({
    $or: [{ username }, { email }]
  })

  if (existedUser) {
    throw new ApiError(409, "User with email or username already exists")
  }

  
})

export const logoutUser = asyncHandler(async (req, res) => {
  const { username, email, password } = req.body

  console.log(username, email, password)
})

export const getAllUsers = asyncHandler(async (req, res) => {
  const { username, email, password } = req.body

  console.log(username, email, password)
})
