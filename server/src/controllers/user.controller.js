import User from '../models/user.model.js'
import asyncHandler from '../utils/asyncHandler.js'
import ApiResponse from '../utils/ApiResponse.js'
import ApiError from '../utils/ApiError.js'
import uploadOnCloudinary from '../utils/cloudinary.js'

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
  console.log(username, email, password)
  if (
    [username, email, password].some((field) => typeof field !== 'string' || field.trim() === '')
  ) {
    throw new ApiError(400, "All fields are required")
  }

  const existedUser = await User.findOne({
    $or: [{ username }, { email }]
  })

  if (existedUser) {
    throw new ApiError(409, "User with email or username already exists")
  }

  console.log(req.file)
  const avatarLocalPath = req.file?.path
  
  if (!avatarLocalPath) {
    throw new ApiError(400, "Avatar local file path is required")
  }
  
  const avatar = await uploadOnCloudinary(avatarLocalPath)
  
  if (!avatar) {
    throw new ApiError(400, "Avatar file is required")
  }

  const user = await User.create({
    username,
    email,
    password,
    avatar: avatar?.url || ""
  })

  const createdUser = await User.findById(user._id).select(
    "-password -refreshToken"
  )

  if (!createdUser) {
    throw new ApiError(500, "User creation failed")
  }

  return res.status(201).json(
    new ApiResponse(200, { user: createdUser }, "User registered successfully")
  )
})

export const loginUser = asyncHandler(async (req, res) => {
  const { username, email, password } = req.body
  console.log(username, email, password)
  if (!username && !email) {
    throw new ApiError(400, "username or email is required")
  }
  
  const user = await User.findOne({
    $or: [{username}, {email}]
  })

  if (!user) {
    throw new ApiError(404, "User does not exist")
  }

  const isPasswordValid = await user.isPasswordCorrect(password)

  if (!isPasswordValid) {
    throw new ApiError(401, "Invalid user credentials")
  }

  const {accessToken, refreshToken} = await generateAccessAndRefreshTokens(user._id)

  const loggedInUser = await User.findById(user._id).select("-password -refreshToken")

  const options = {
    httpOnly: true,
    secure: true
  }

  return res
  .status(200)
  .cookie("accessToken", accessToken, options)
  .cookie("refreshToken", refreshToken, options)
  .json(
    new ApiResponse(
      200, 
      {
        user: loggedInUser, accessToken, refreshToken
      },
      "User logged In Successfully"
    )
  )
})

export const logoutUser = asyncHandler(async (req, res) => {
  await User.findByIdAndUpdate(
    req.user._id,
    {
      $unset: {
        refreshToken: 1
      }
    },
    {
      new: true
    }
  )

  const options = {
    httpOnly: true,
    secure: true
  }

  return res
  .status(200)
  .clearCookie("accessToken", options)
  .clearCookie("refreshToken", options)
  .json(new ApiResponse(200, {}, "User logged Out"))
})

export const getAllUsers = asyncHandler(async (req, res) => {
  const { username, email, password } = req.body ?? {}

  console.log(username, email, password)
})
