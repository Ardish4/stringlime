import { useEffect, useMemo, useState } from "react"
import { api as axios } from "@/lib/api"
import { io, Socket } from "socket.io-client"
import ChatList from "@/components/chat-list"
import MessageSection, { type ChatThread } from "@/components/message-section"


const Home = () => {
  const [selectedChatId, setSelectedChatId] = useState<string | null>(null)
  const [chatsData, setChatsData] = useState<any[]>([])
  const [messagesMap, setMessagesMap] = useState<Record<string, any[]>>({})
  const [myId, setMyId] = useState<string | null>(null)
  const [socket, setSocket] = useState<Socket | null>(null)
  const [onlineUsers, setOnlineUsers] = useState<Set<string>>(new Set())
  const [typingUsers, setTypingUsers] = useState<Record<string, string | null>>({})

  useEffect(() => {
    if (!myId) return
    const newSocket = io("/", { withCredentials: true })
    setSocket(newSocket)

    return () => {
      newSocket.close()
    }
  }, [myId])

  useEffect(() => {
    if (!socket || !selectedChatId) return
    socket.emit("join_chat", selectedChatId)

    return () => {
      socket.emit("leave_chat", selectedChatId)
    }
  }, [socket, selectedChatId])

  useEffect(() => {
    if (!socket) return

    const handleReceiveMessage = (message: any) => {
      setMessagesMap(prev => {
        const chatId = message.chatId
        if (!chatId) return prev
        const existing = prev[chatId] || []
        // Avoid duplicate render
        if (existing.some(m => m._id === message._id)) return prev
        return {
          ...prev,
          [chatId]: [...existing, message]
        }
      })
      // Bring updated chat to top or update preview
      setChatsData(prevChats => prevChats.map(c => {
        if (c._id === message.chatId) {
          return { ...c, lastMessage: message }
        }
        return c
      }))
    }

    const handleOnlineUsers = (users: string[]) => setOnlineUsers(new Set(users))
    const handleUserOnline = (userId: string) => setOnlineUsers(prev => { const n = new Set(prev); n.add(userId); return n })
    const handleUserOffline = (userId: string) => setOnlineUsers(prev => { const n = new Set(prev); n.delete(userId); return n })
    const handleTyping = ({ chatId, username }: any) => setTypingUsers(prev => ({ ...prev, [chatId]: username }))
    const handleStopTyping = ({ chatId }: any) => setTypingUsers(prev => ({ ...prev, [chatId]: null }))

    socket.on("receive_message", handleReceiveMessage)
    socket.on("online_users", handleOnlineUsers)
    socket.on("user_online", handleUserOnline)
    socket.on("user_offline", handleUserOffline)
    socket.on("typing", handleTyping)
    socket.on("stop_typing", handleStopTyping)

    return () => {
      socket.off("receive_message", handleReceiveMessage)
      socket.off("online_users", handleOnlineUsers)
      socket.off("user_online", handleUserOnline)
      socket.off("user_offline", handleUserOffline)
      socket.off("typing", handleTyping)
      socket.off("stop_typing", handleStopTyping)
    }
  }, [socket])

  useEffect(() => {
    const fetchChats = async () => {
      try {
        const res = await axios.get('/chatlist')
        const data = res.data?.data

        if (data) {
          setMyId(data.userId)
          setChatsData(data.chats || [])
        }
      } catch (err) {
        console.error(err)
      }
    }
    fetchChats()
  }, [])

  useEffect(() => {
    if (!selectedChatId) return
    if (messagesMap[selectedChatId]) return // already fetched

    const fetchMessages = async () => {
      try {
        const res = await axios.get(`/messages/${selectedChatId}`)
        setMessagesMap(prev => ({ ...prev, [selectedChatId]: res.data?.data || [] }))

        // As a hack to find my ID, if we sent any message we can deduce it, but let's just 
        // try to find the other participant dynamically.
      } catch (err) {
        console.error(err)
      }
    }
    fetchMessages()
  }, [selectedChatId, messagesMap])

  // Build the activeThread object required by MessageSection
  const activeThread = useMemo<ChatThread | null>(() => {
    if (!selectedChatId) return null

    // Find chat in data
    const chat = chatsData.find(c => c._id === selectedChatId)
    if (!chat) return null

    let title = chat.name || "Chat"
    let username: string | undefined = undefined
    let avatar: string | undefined = undefined
    let online = false
    let lastSeen: string | undefined = chat.updatedAt || chat.lastMessage?.createdAt
    if (!chat.isGroup && chat.participants?.length > 0) {
      const otherParticipant = chat.participants.find((p: any) => p?._id !== myId) || chat.participants[0]
      title = otherParticipant?.displayName || otherParticipant?.username || "Unknown"
      username = otherParticipant?.username
      avatar = otherParticipant?.avatar
      online = otherParticipant ? onlineUsers.has(otherParticipant._id) : false
      lastSeen = otherParticipant?.lastSeen || chat.updatedAt || chat.lastMessage?.createdAt
    }

    const initials = (title || "CH").substring(0, 2).toUpperCase()
    const msgs = messagesMap[selectedChatId] || []
    return {
      id: chat._id,
      name: title,
      username,
      avatar,
      initials,
      online,
      lastSeen,
      isBlocked: chat.block || false,
      messages: msgs.map(m => ({
        id: m._id,
        text: m.content,
        // Using myId derived from the chatlist fetch
        fromMe: m.sender?._id === myId,
        timestamp: m.createdAt
      }))
    }
  }, [selectedChatId, chatsData, messagesMap, myId, onlineUsers])

  // Map to ChatList props
  const chatListProps = chatsData.map(chat => {
    let title = chat.name || "Chat"
    let online = false
    if (!chat.isGroup && chat.participants?.length > 0) {
      const otherParticipant = chat.participants.find((p: any) => p?._id !== myId) || chat.participants[0]
      title = otherParticipant?.displayName || otherParticipant?.username || "User"
      online = otherParticipant ? onlineUsers.has(otherParticipant._id) : false
    }

    return {
      id: chat._id,
      name: title,
      message: chat.lastMessage?.content || "No messages yet",
      timestamp: chat.lastMessage?.createdAt || "",
      initials: title.substring(0, 2).toUpperCase(),
      unreadCount: 0,
      online,
      active: chat._id === selectedChatId
    }
  })

  const handleSendMessage = async (text: string) => {
    if (!selectedChatId || !socket) return
    socket.emit('send_message', { chatId: selectedChatId, content: text })
  }

  const handleTyping = () => {
    if (selectedChatId && socket) socket.emit("typing", selectedChatId)
  }
  const handleStopTyping = () => {
    if (selectedChatId && socket) socket.emit("stop_typing", selectedChatId)
  }

  return (
    <div className="flex h-[100dvh] flex-col overflow-hidden bg-background text-foreground md:flex-row">
      <aside className={selectedChatId ? "hidden md:block md:h-screen md:w-[360px] md:flex-shrink-0" : "block h-full w-full md:block md:h-screen md:w-[360px] md:flex-shrink-0"}>
        <ChatList
          chats={chatListProps}
          selectedChatId={selectedChatId}
          onSelectChat={(chatId) => setSelectedChatId(chatId)}
        />
      </aside>

      <main className={selectedChatId ? "flex h-full min-h-0 flex-1 flex-col border-t border-border/60 bg-[radial-gradient(circle_at_top_left,_rgba(15,118,110,0.12),_transparent_48%),linear-gradient(135deg,_rgba(255,255,255,0.96),_rgba(240,253,250,0.95))] dark:bg-[radial-gradient(circle_at_top_left,_rgba(45,212,191,0.16),_transparent_48%),linear-gradient(135deg,_rgba(15,23,42,0.98),_rgba(3,7,18,0.98))] md:flex md:h-screen md:min-h-0 md:border-t-0" : "hidden h-full min-h-0 flex-1 flex-col border-t border-border/60 bg-[radial-gradient(circle_at_top_left,_rgba(15,118,110,0.12),_transparent_48%),linear-gradient(135deg,_rgba(255,255,255,0.96),_rgba(240,253,250,0.95))] dark:bg-[radial-gradient(circle_at_top_left,_rgba(45,212,191,0.16),_transparent_48%),linear-gradient(135deg,_rgba(15,23,42,0.98),_rgba(3,7,18,0.98))] md:flex md:h-screen md:min-h-0 md:border-t-0"}>
        {activeThread ? (
          <MessageSection
            activeThread={activeThread}
            onBack={() => setSelectedChatId(null)}
            onSendMessage={handleSendMessage}
            isTyping={typingUsers[selectedChatId as string] || null}
            onTyping={handleTyping}
            onStopTyping={handleStopTyping}
            onBlockStatusChange={(chatId, blocked) => {
              setChatsData(prev => prev.map(c => c._id === chatId ? { ...c, block: blocked } : c))
            }}
          />
        ) : (
          <div className="flex h-full items-center justify-center text-muted-foreground/50">
            Select a chat to start messaging
          </div>
        )}
      </main>
    </div>
  )
}

export default Home
