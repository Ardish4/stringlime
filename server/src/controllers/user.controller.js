import User from '../models/user.model.js'
import Chatlist from '../models/chatlist.model.js'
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

  const newChatlist = await Chatlist.create({
    userId: user._id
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

export const updateAvatar = asyncHandler(async (req, res) => {
  const avatarLocalPath = req.file?.path
  
  if (!avatarLocalPath) {
    throw new ApiError(400, "Avatar local file path is required")
  }
  
  const avatar = await uploadOnCloudinary(avatarLocalPath)
  
  if (!avatar) {
    throw new ApiError(400, "Avatar file is required")
  }

  const updatedUser = await User.findById(req.user._id)
  updatedUser.avatar = avatar.url
  await updatedUser.save()
  
  return res.status(200).json(
    new ApiResponse(200, updatedUser.avatar, "Avatar Updated")
  )
})

export const deleteAvatar = asyncHandler(async (req, res) => {
  const updatedUser = await User.findById(req.user._id)

  if (!updatedUser) {
    throw new ApiError(400, "User not found")
  }

  if (updatedUser.avatar == '') {
    throw new ApiError(400, "Avatar not found")
  }
  updatedUser.avatar = ''
  await updatedUser.save()

  return res.status(200).json(
    new ApiResponse(200, updatedUser, "Avatar deleted")
  )
})

export const updateDisplayName = asyncHandler(async (req, res) => {
  const { displayName } = req.body

  if (!displayName || displayName == '') {
    throw new ApiError(400, "Display name is required")
  }

  const existedUser = await User.findById(req.user._id)

  if (!existedUser) {
    throw new ApiError(400, "User not found")
  }

  existedUser.displayName = displayName
  await existedUser.save()

  return res.status(200).json(
    new ApiResponse(200, existedUser.displayName, "Display name updated")
  )
})

export const updateDescription = asyncHandler(async (req, res) => {
  const { description } = req.body

  if (!description || description == '') {
    throw new ApiError(400, "Display name is required")
  }

  const existedUser = await User.findById(req.user._id)

  if (!existedUser) {
    throw new ApiError(400, "User not found")
  }

  existedUser.description = description
  await existedUser.save()

  return res.status(200).json(
    new ApiResponse(200, existedUser.description, "Display name updated")
  )
})

export const searchUserByUsername = asyncHandler(async (req, res) => {
  const { username } = req.query

  if (!username || typeof username !== 'string' || username.trim() === '') {
    throw new ApiError(400, 'username query is required')
  }

  const user = await User.findOne({ username: { $regex: username, $options: 'i' } }).select('-password -refreshToken')

  res.status(200).json(
    new ApiResponse(200, user, 'User Found')
  )
})
