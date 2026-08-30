import User from '../models/user.model.js'
import Chat from '../models/chat.model.js'
import asyncHandler from '../utils/asyncHandler.js'
import ApiResponse from '../utils/ApiResponse.js'
import ApiError from '../utils/ApiError.js'
import uploadOnCloudinary from '../utils/cloudinary.js'

export const createDM = asyncHandler(async (req, res) => {
  const { userId } = req.body

  if (!userId) {
    throw new ApiError("Username is required")
  }

  const existingChat = await Chat.findOne({
    isGroup: false,
    $and: [
      { participants: { $elemMatch: { $eq: req.user._id } } },
      { participants: { $elemMatch: { $eq: userId } } }
    ]
  })

  if (existingChat) {
    return res.status(200).json(
      new ApiResponse(200, existingChat, "Chat retrieved")
    )
  }

  const newChat = await Chat.create({
    isGroup: false,
    participants: [req.user._id, userId]
  })

  return res.status(201).json(
    new ApiResponse(201, newChat, "DM created successfully")
  )
})

export const createGroup = asyncHandler(async (req, res) => {
  const { name, members } = req.body

  if (!members) {
    throw new ApiError(400, "Group chats require at least 1 member including you")
  }

  const allParticipants = [...members, req.user._id]

  const groupChat = await Chat.create({
    name,
    isGroup: true,
    participants: allParticipants,
    groupAdmin: req.user._id
  })

  return res.status(201).json(
    new ApiResponse(201, groupChat, "Group created successfully")
  )
})

export const blockDM = asyncHandler(async (req, res) => {
  const { chatId } = req.body

  if (!chatId) {
    throw new ApiError("ChatID is required")
  }

  const chat = await Chat.findByIdAndUpdate(
    chatId,
    {
      $set: { block: true }
    },
    {
      returnDocument: "after"
    }
  )

  return res.status(200).json(
    new ApiResponse(200, chat, "Chat blocked")
  )
})

export const unblockDM = asyncHandler(async (req, res) => {
  const { chatId } = req.body

  if (!chatId) {
    throw new ApiError("ChatID is required")
  }

  const chat = await Chat.findByIdAndUpdate(
    chatId,
    {
      $set: { block: false }
    },
    {
      returnDocument: "after"
    }
  )

  return res.status(200).json(
    new ApiResponse(200, chat, "Chat unblocked")
  )
})

export const addMembers = asyncHandler(async (req, res) => {
  const { memberIds } = req.body
  const { chatId } = req.params

  if (!Array.isArray(memberIds) || memberIds.length === 0) {
    return res.status(400).json({
      success: false,
      message: 'memberIds must be a non-empty array of user IDs.'
    })
  }

  const chat = await Chat.findById(chatId);

  if (!chat) {
    return res.status(404).json({
      success: false,
      message: 'Chat not found.'
    })
  }

  if (!chat.isGroup) {
    return res.status(400).json({
      success: false,
      message: 'Cannot add members to a 1-on-1 direct chat.'
    })
  }

  if (chat.groupAdmin?.toString() !== req.user._id.toString()) {
    return res.status(403).json({
      success: false,
      message: 'Only the group admin is allowed to add members.'
    })
  }

  const updatedChat = await Chat.findByIdAndUpdate(
    chatId,
    {
      $addToSet: {
        participants: { $each: memberIds }
      }
    },
    { returnDocument: "after" }
  )
  .populate('participants', 'name avatar email')
  .populate('groupAdmin', 'name avatar email')
  .populate('lastMessage')

  return res.status(200).json({
    success: true,
    message: 'Members added successfully.',
    data: updatedChat
  })
})

export const removeMember = asyncHandler(async (req, res) => {
  const { memberId } = req.body;
  const { chatId } = req.params; // Expecting route parameter like DELETE /api/chats/:chatId/members

  // 1. Validate payload
  if (!memberId) {
    return res.status(400).json({
      success: false,
      message: 'memberId is required.'
    });
  }

  // 2. Fetch the target chat
  const chat = await Chat.findById(chatId);

  if (!chat) {
    return res.status(404).json({
      success: false,
      message: 'Chat not found.'
    });
  }

  // 3. Ensure it is a group chat
  if (!chat.isGroup) {
    return res.status(400).json({
      success: false,
      message: 'Cannot remove members from a 1-on-1 direct chat.'
    });
  }

  const requestingUserId = req.user._id.toString();
  const isSelfRemoval = requestingUserId === memberId.toString();
  const isAdmin = chat.groupAdmin?.toString() === requestingUserId;

  // 4. Authorization: Only admin can kick members; non-admins can only remove themselves (leave)
  if (!isAdmin && !isSelfRemoval) {
    return res.status(403).json({
      success: false,
      message: 'Only the group admin can remove other members.'
    });
  }

  // 5. Verify the user is actually in the group
  const isMemberInGroup = chat.participants.some(
    (id) => id.toString() === memberId.toString()
  );

  if (!isMemberInGroup) {
    return res.status(400).json({
      success: false,
      message: 'User is not a member of this group.'
    });
  }

  // 6. Handle Admin Transfer if the admin is leaving/removed
  let updatedAdmin = chat.groupAdmin;
  const remainingParticipants = chat.participants.filter(
    (id) => id.toString() !== memberId.toString()
  );

  if (chat.groupAdmin?.toString() === memberId.toString()) {
    // Pass admin rights to the next oldest member in the array (or null if empty)
    updatedAdmin = remainingParticipants.length > 0 ? remainingParticipants[0] : null;
  }

  // 7. Remove member atomically using $pull
  const updatedChat = await Chat.findByIdAndUpdate(
    chatId,
    {
      $pull: { participants: memberId },
      $set: { groupAdmin: updatedAdmin }
    },
    { returnDocument: "after" }
  )
    .populate('participants', 'name avatar email')
    .populate('groupAdmin', 'name avatar email')
    .populate('lastMessage');

  return res.status(200).json(
    new ApiResponse(
      200, updatedChat,
      isSelfRemoval ? 'Successfully left the group.' : 'Member removed successfully.'
    )
  )
})
