import { ArrowLeft, EllipsisVertical } from "lucide-react"
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetFooter,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet"
import { Message, MessageContent } from "@/components/ui/message"
import { Bubble, BubbleContent } from "@/components/ui/bubble"
import { Marker, MarkerContent } from "@/components/ui/marker"

import ProfileSection from "./profile-section"
import { Separator } from "./ui/separator"

export type ChatMessage = {
  id: string
  text: string
  fromMe: boolean
  timestamp: string
}

export type ChatThread = {
  id: string
  name: string
  username?: string
  initials: string
  avatar?: string
  online: boolean
  lastSeen?: string
  isBlocked?: boolean
  messages: ChatMessage[]
}

type MessageSectionProps = {
  activeThread: ChatThread
  onBack?: () => void
  onSendMessage?: (text: string) => void
  isTyping?: string | null
  onTyping?: () => void
  onStopTyping?: () => void
  onBlockStatusChange?: (chatId: string, blocked: boolean) => void
}


import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { api as axios } from "@/lib/api"

const formatLastSeen = (value?: string) => {
  if (!value) return "Last active recently"

  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return "Last active recently"

  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(date)
}

const MessageSection = ({ activeThread, onBack, onSendMessage, isTyping, onTyping, onStopTyping, onBlockStatusChange }: MessageSectionProps) => {
  const [inputText, setInputText] = useState("")
  const typingTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const statusText = activeThread.online
    ? activeThread.lastSeen
      ? `Online • last seen ${formatLastSeen(activeThread.lastSeen)}`
      : "Online"
    : activeThread.lastSeen
      ? `Last seen ${formatLastSeen(activeThread.lastSeen)}`
      : "Last active recently"

  const handleBlockToggle = async () => {
    try {
      const endpoint = activeThread.isBlocked ? '/chat/unblock' : '/chat/block'
      await axios.post(endpoint, { chatId: activeThread.id })
      onBlockStatusChange?.(activeThread.id, !activeThread.isBlocked)
    } catch (e) {
      console.error(e)
    }
  }

  const handleSend = () => {
    if (!inputText.trim()) return
    onSendMessage?.(inputText)
    setInputText("")
  }
  const handleInputChange = (e: any) => {
    setInputText(e.target.value)
    onTyping?.()

    if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current)
    typingTimeoutRef.current = setTimeout(() => {
      onStopTyping?.()
    }, 2000)
  }

  return (
    <div className="flex h-full min-h-0 w-full flex-col overflow-hidden">
      <header className="flex items-center gap-3 border-b border-border/60 bg-transparent px-4 py-3 backdrop-blur sm:px-6">
        <button
          type="button"
          onClick={onBack}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-border/60 bg-background/90 text-muted-foreground transition hover:bg-accent md:hidden"
          aria-label="Go back to chat list"
        >
          <ArrowLeft className="h-4 w-4" />
        </button>

        <div className="flex items-center gap-3">
          <Avatar size="lg" className="shadow-sm">
            <AvatarFallback>{activeThread.initials}</AvatarFallback>
          </Avatar>
          <div>
            <p className="font-semibold">{activeThread.name}</p>
            <p className="text-sm text-muted-foreground">{statusText}</p>
          </div>
        </div>

        <Sheet>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full ml-auto">
              <EllipsisVertical />
            </Button>
          </SheetTrigger>

          <SheetContent side="right" className="w-screen max-w-md">
            <SheetHeader>
              <SheetTitle className="select-none">Contact Info</SheetTitle>
              <SheetDescription className="select-none">
                View profile details and quick actions for this conversation.
              </SheetDescription>
            </SheetHeader>
            <ProfileSection
              name={activeThread.name}
              username={activeThread.username}
              initials={activeThread.initials}
              avatar={activeThread.avatar}
            />
            <SheetFooter>
              <Separator />
              <Button
                variant={activeThread.isBlocked ? "outline" : "destructive"}
                onClick={handleBlockToggle}
              >
                {activeThread.isBlocked ? "Unblock" : "Block"}
              </Button>
            </SheetFooter>
          </SheetContent>
        </Sheet>
      </header>

      <ScrollArea className="min-h-0 flex-1 bg-transparent p-4 sm:p-6">
        <div className="space-y-4">
          <div className="flex w-full flex-col gap-4 ">
            {activeThread.messages?.map((message) => (
              <Message align={message.fromMe ? "end" : "start"} key={message.id}>
                {/* <MessageAvatar>
                  <Avatar>
                    <AvatarImage src="/avatars/10.png" alt="@me" />
                    <AvatarFallback>ME</AvatarFallback>
                  </Avatar>
                </MessageAvatar> */}
                <MessageContent>
                  <Bubble variant={message.fromMe ? "default" : "secondary"}>
                    <BubbleContent >{message.text}</BubbleContent>
                  </Bubble>
                </MessageContent>
              </Message>
            ))}

            {isTyping && (
              <Marker role="status">
                <MarkerContent className="shimmer">
                  <span className="font-medium">{isTyping}</span> is typing...
                </MarkerContent>
              </Marker>
            )}
          </div>
        </div>
        <ScrollBar orientation="vertical" />
      </ScrollArea>

      <footer className="mt-auto border-t border-border/60 bg-transparent p-3 backdrop-blur sm:p-3">
        <div className="flex items-center gap-2 rounded-full border border-border bg-background/90 px-3 py-2 shadow-sm">
          <input
            type="text"
            className="flex-1 bg-transparent px-2 py-1 text-sm outline-none disabled:opacity-50 placeholder:text-muted-foreground"
            placeholder={activeThread.isBlocked ? "Chat is blocked" : "Type a message..."}
            value={inputText}
            onChange={handleInputChange}
            disabled={activeThread.isBlocked}
            onKeyDown={e => {
              if (e.key === "Enter") handleSend()
            }}
          />
          <button
            onClick={handleSend}
            disabled={activeThread.isBlocked || !inputText.trim()}
            className="rounded-full bg-primary px-3 py-2 text-sm font-medium text-primary-foreground transition hover:bg-primary/90 disabled:opacity-50 disabled:pointer-events-none"
          >
            Send
          </button>
        </div>
      </footer>
    </div>
  )
}

export default MessageSection