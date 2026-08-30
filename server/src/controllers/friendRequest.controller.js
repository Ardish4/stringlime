import User from '../models/user.model.js'
import FriendRequest from '../models/friendRequest.model.js'
import Chat from '../models/chat.model.js'
import asyncHandler from '../utils/asyncHandler.js'
import ApiResponse from '../utils/ApiResponse.js'
import ApiError from '../utils/ApiError.js'

export const sendFriendRequest = asyncHandler(async (req, res) => {
  const { recipientUsername } = req.body

  if (!recipientUsername) {
    throw new ApiError(400, "Recipient username is required")
  }

  const recipientUser = await User.findOne({ username: recipientUsername }).select('-password -refreshToken').exec()
  console.log(recipientUser)

  if (!recipientUser) {
    throw new ApiError(404, "Recipient user not found")
  }

  const existingRequest = await FriendRequest.findOne({
    sender: req.user._id,
    recipient: recipientUser._id,
    status: 'pending'
  })

  if (existingRequest) {
    throw new ApiError(400, "Friend request already sent")
  }

  const newFriendRequest = new FriendRequest({
    sender: req.user._id,
    recipient: recipientUser._id
  })
  newFriendRequest.save()

  if (!newFriendRequest) {
    throw new ApiError(400, "Request creation failed")
  }

  return res.status(201).json(
    new ApiResponse(200, newFriendRequest, "Friend request sent")
  )
})

export const getPendingRequest = asyncHandler(async (req, res) => {
  const pendingRequests = await FriendRequest.find({
    status: 'pending',
    recipient: req.user._id
  }).select('_id sender')
    .populate('sender', 'username avatar displayName')
    .populate('recipient', 'username avatar displayName')

  return res.status(200).json(
    new ApiResponse(200, pendingRequests, "Pending requests fetched")
  )
})

import Chatlist from '../models/chatlist.model.js'

export const acceptFriendRequest = asyncHandler(async (req, res) => {
  const { requestId } = req.body

  if (!requestId) {
    throw new ApiError(400, "Request ID is required")
  }

  const friendRequest = await FriendRequest.findById(requestId)

  if (!friendRequest) {
    throw new ApiError(404, "Friend request not found")
  }

  await User.findByIdAndUpdate(
    friendRequest.sender,
    { $addToSet: { friends: friendRequest.recipient } },
    { returnDocument: "after" }
  )
  await User.findByIdAndUpdate(
    friendRequest.recipient,
    { $addToSet: { friends: friendRequest.sender } },
    { returnDocument: "after" }
  )

  friendRequest.status = 'accepted'
  await friendRequest.save()

  // Auto-create a DM chat for them
  let existingChat = await Chat.findOne({
    isGroup: false,
    $and: [
      { participants: { $elemMatch: { $eq: friendRequest.sender } } },
      { participants: { $elemMatch: { $eq: friendRequest.recipient } } }
    ]
  })

  if (!existingChat) {
    existingChat = await Chat.create({
      isGroup: false,
      participants: [friendRequest.sender, friendRequest.recipient]
    })
  }

  // Add the chat to both users' chatlists
  await Chatlist.findOneAndUpdate(
    { userId: friendRequest.sender },
    { $addToSet: { chats: existingChat._id } },
    { upsert: true }
  )

  await Chatlist.findOneAndUpdate(
    { userId: friendRequest.recipient },
    { $addToSet: { chats: existingChat._id } },
    { upsert: true }
  )

  return res.status(200).json(
    new ApiResponse(200, friendRequest, "Friend request accepted and chat created")
  )
})

export const rejectFriendRequest = asyncHandler(async (req, res) => {
  const { requestId } = req.body

  if (!requestId) {
    throw new ApiError(400, "Request ID is required")
  }

  const friendRequest = await FriendRequest.findOneAndDelete({
    _id: requestId,
    recipient: req.user._id,
    status: 'pending'
  })

  return res.status(200).json(
    new ApiResponse(200, friendRequest, "Friend request rejected")
  )
})
