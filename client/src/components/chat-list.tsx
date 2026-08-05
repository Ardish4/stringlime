import { Badge } from "@/components/ui/badge"

import ChatItem, { type ChatItemData } from "./chat-item"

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
  title = "Messages",
  subtitle = "Recent conversations",
  selectedChatId,
  onSelectChat,
}: ChatListProps) => {
  const unreadCount = chats.filter((chat) => (chat.unreadCount ?? 0) > 0).length

  return (
    <div className="flex h-full flex-col bg-background/95">
      <div className="flex items-center justify-between border-b border-border/60 px-4 py-3 sm:px-5">
        <div>
          <p className="text-sm font-semibold text-foreground">{title}</p>
          <p className="text-xs text-muted-foreground">{subtitle}</p>
        </div>
        <Badge variant="secondary" className="rounded-full px-2.5">
          {unreadCount}
        </Badge>
      </div>

      <div className="flex-1 overflow-y-auto px-2 py-2 sm:px-3">
        <div className="space-y-1">
          {chats.map((chat) => (
            <ChatItem
              key={chat.id}
              {...chat}
              active={chat.id === selectedChatId}
              onClick={() => onSelectChat?.(chat.id)}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

export default ChatList
