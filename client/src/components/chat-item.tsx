import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

export type ChatItemData = {
  id: string
  name: string
  message: string
  timestamp: string
  initials?: string
  avatar?: string
  unreadCount?: number
  online?: boolean
  muted?: boolean
  active?: boolean
}

type ChatItemProps = ChatItemData & {
  onClick?: () => void
}

const formatChatTimestamp = (value?: string) => {
  if (!value) return ""

  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return value

  return new Intl.DateTimeFormat("en-US", {
    hour: "numeric",
    minute: "2-digit",
  }).format(date)
}

const ChatItem = ({
  name,
  message,
  timestamp,
  initials,
  avatar,
  unreadCount = 0,
  online = false,
  muted = false,
  active = false,
  onClick,
}: ChatItemProps) => {
  const fallback =
    initials ??
    name
      .split(" ")
      .map((word) => word[0])
      .slice(0, 2)
      .join("")
      .toUpperCase()

  const formattedTime = formatChatTimestamp(timestamp)

  return (
    <button
      type="button"
      onClick={onClick}
      data-active={active}
      className={cn(
        "group flex w-full items-center gap-3 rounded-2xl border border-transparent px-3 py-3 text-left transition-all duration-200 hover:border-primary/20 hover:bg-accent/70 hover:shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50",
        active && "border-primary/20 bg-primary/10 shadow-sm"
      )}
    >
      <div className="relative shrink-0">
        <Avatar size="lg" className="shadow-sm">
          {avatar ? <AvatarImage src={avatar} alt={name} /> : null}
          <AvatarFallback>{fallback}</AvatarFallback>
        </Avatar>
        {online ? (
          <span className="absolute bottom-0 right-0 h-3.5 w-3.5 rounded-full border-2 border-background bg-emerald-500" />
        ) : null}
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-2">
          <p className="truncate font-semibold text-foreground">{name}</p>
          <span className={cn("text-[11px] font-medium", muted ? "text-muted-foreground" : "text-muted-foreground/90")}> 
            {formattedTime}
          </span>
        </div>

        <div className="mt-1 flex items-center justify-between gap-2">
          <p className={cn("truncate text-sm", muted ? "text-muted-foreground" : "text-foreground/80")}>{message}</p>
          {unreadCount > 0 ? (
            <Badge variant="default" className="h-6 min-w-6 rounded-full px-2.5 text-[11px]">
              {unreadCount}
            </Badge>
          ) : null}
        </div>
      </div>
    </button>
  )
}

export default ChatItem