import mongoose from 'mongoose'

const chatlistSchema = mongoose.Schema({
  userId: {
    type: String,
    require: true
  },
  chats: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Chat'
    }
  ]
})

const Chatlist = mongoose.model('Chatlist', chatlistSchema)
export default Chatlist
