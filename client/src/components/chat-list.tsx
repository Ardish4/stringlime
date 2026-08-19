import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area"
import { MessageSquare } from "lucide-react"
import { Field } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose
} from "@/components/ui/dialog"
import { UserRoundPlus, LogOut, Bell } from "lucide-react"

import axios from "axios"
import { data, useNavigate } from "react-router"
import { useAuth } from "@/context/AuthContext"

import ChatItem, { type ChatItemData } from "./chat-item"
import UserCard from "./user-card"
import FriendRequests from "./friend-requests"
import { useState } from "react"

type ChatListProps = {
  chats?: ChatItemData[]
  title?: string
  subtitle?: string
  selectedChatId?: string | null
  onSelectChat?: (chatId: string) => void
}

const defaultChats: ChatItemData[] = [
  {
    id: "ava",
    name: "Ava Chen",
    message: "Can we review the latest mockups before lunch?",
    timestamp: "09:24",
    initials: "AC",
    unreadCount: 2,
    online: true,
    active: true,
  },
  {
    id: "david",
    name: "David Kim",
    message: "The deployment build is green. 🚀",
    timestamp: "08:41",
    initials: "DK",
    unreadCount: 0,
  },
  {
    id: "sophia",
    name: "Sophia Patel",
    message: "I sent the updated color palette over.",
    timestamp: "Yesterday",
    initials: "SP",
    muted: true,
  },
  {
    id: "marco",
    name: "Marco Ruiz",
    message: "Let’s sync on the mobile handoff tomorrow.",
    timestamp: "Mon",
    initials: "MR",
    unreadCount: 1,
  },
  {
    id: "nina",
    name: "Nina Alvarez",
    message: "The new landing page copy is ready for approval.",
    timestamp: "Sun",
    initials: "NA",
    unreadCount: 3,
  },
  {
    id: "jules",
    name: "Jules Carter",
    message: "I uploaded the latest QA notes to the shared drive.",
    timestamp: "Sun",
    initials: "JC",
  },
  {
    id: "mika",
    name: "Mika Singh",
    message: "Can you confirm the revised timeline for the sprint?",
    timestamp: "Sat",
    initials: "MS",
    unreadCount: 1,
  },
  {
    id: "oliver",
    name: "Oliver Brooks",
    message: "I’m heading into the design review now.",
    timestamp: "Fri",
    initials: "OB",
    muted: true,
  },
  {
    id: "maya",
    name: "Maya Ortiz",
    message: "The prototype feels much more polished today.",
    timestamp: "Fri",
    initials: "MO",
    unreadCount: 4,
  },
  {
    id: "leo",
    name: "Leo Nguyen",
    message: "I left a few comments in the Figma file.",
    timestamp: "Thu",
    initials: "LN",
  },
]

const ChatList = ({
  chats = defaultChats,
  selectedChatId,
  onSelectChat,
}: ChatListProps) => {
  const navigate = useNavigate()
  const auth = useAuth()
  const [usernameInput, setUsernameInput] = useState("")
  const [user, setUser] = useState({
    _id: "",
    displayName: "",
    username: "",
    avatar: ""
  })

  const handleLogout = async () => {
    try {
      // Call server logout route (server expects cookies)
      await axios.post('/api/v1/users/logout', {}, { withCredentials: true })
    }
    catch(e) {
      console.log('Logout request failed', e)
    }
    // Clear client auth state regardless of server response
    auth.logout()
    navigate('/login')
  }

  const handleSearchUsers = async () => {
    if (!usernameInput) return
    const res = await axios.get(`/api/v1/users/search?username=${usernameInput}`)
    const data = res.data.data
    if (data._id == "") return
    setUser({
      _id: data._id,
      displayName: data.displayName,
      username: data.username,
      avatar: data.avatar,
    })
  }

  return (
    <div className="flex h-full w-full flex-col overflow-hidden select-none bg-background/95">
      <div className="flex shrink-0 items-center justify-between p-4 sm:px-5">
        <div className="flex justify-center items-center gap-2 w-full">
          <div className="w-8 h-8 bg-primary rounded-xl flex items-center justify-center shadow-sm shadow-primary/20">
            <MessageSquare className="w-4 h-4 text-primary-foreground" />
          </div>
          <p className="text-xl font-bold tracking-tighter text-foreground">Stringlime</p>
          <div className="ml-auto">
            <Dialog>
              <DialogTrigger asChild>
                <Button variant='ghost'>
                  <Bell />
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Notifications</DialogTitle>
                  <DialogDescription>
                    Here you can access all the friend requests from other persons.
                  </DialogDescription>
                </DialogHeader>
                <div className="-mx-4 no-scrollbar max-h-[50vh] overflow-y-auto px-4">
                  <FriendRequests />
                </div>
                <DialogFooter>
                  <DialogClose asChild>
                    <Button variant="outline" onClick={() => setUsernameInput('')}>Close</Button>
                  </DialogClose>
                </DialogFooter>
              </DialogContent>
            </Dialog>
            <Button onClick={(e) => {
              e.preventDefault()
              handleLogout()
            }} variant='ghost'>
              <LogOut />
            </Button>
          </div>
        </div>
      </div>

      <div className="space-y-1 px-4">
        <Field orientation="horizontal">
          <Input type="search" placeholder="Search contacts..." />
          <Button>Search</Button>
        </Field>
      </div>

      {/* Badges */}
      {/* <div className="flex items-center gap-2 px-4 py-2 sm:px-5">
        <Badge variant="default">
          All
        </Badge>
        <Badge variant="outline">
          Unread
        </Badge>
        <Badge variant="outline">
          Group
        </Badge>
      </div> */}

      {/* OVERRIDE: [&_[data-radix-scroll-area-viewport]>div]:!block stops the inner table layout from breaking truncation */}
      <ScrollArea className="flex-1 min-h-0 w-full [&_[data-radix-scroll-area-viewport]>div]:!block">
        <div className="space-y-1 p-2 pr-3 sm:p-3 sm:pr-4">
          {chats.map((chat) => (
            <ChatItem
              key={chat.id}
              {...chat}
              active={chat.id === selectedChatId}
              onClick={() => onSelectChat?.(chat.id)}
            />
          ))}
        </div>
        
        <Dialog>
          <form>
            <DialogTrigger asChild>
              <Button aria-label="New chat" className="absolute bottom-10 right-8 z-20 rounded-full w-12 h-12 p-0 flex items-center justify-center shadow-2xl bg-primary text-primary-foreground">
                <UserRoundPlus className="w-6 h-6" />
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-sm">
              <DialogHeader>
                <DialogTitle>Search People</DialogTitle>
                <DialogDescription>
                  Search usernames starting by @
                </DialogDescription>
              </DialogHeader>
              <Field orientation="horizontal">
                <Input type="search" value={usernameInput} onChange={(e) => setUsernameInput(e.target.value)} placeholder="Search..." />
                <Button onClick={handleSearchUsers}>Search</Button>
              </Field>
              {user._id != ""
                ? <UserCard
                  _id={user._id}
                  displayName={user.displayName}
                  username={user.username}
                  avatar={user.avatar}
                />
                : null
              }
              <DialogFooter>
                <DialogClose asChild>
                  <Button variant="outline">Cancel</Button>
                </DialogClose>
              </DialogFooter>
            </DialogContent>
          </form>
        </Dialog>
        <ScrollBar orientation="vertical" />
      </ScrollArea>
    </div>
  )
}

export default ChatList
