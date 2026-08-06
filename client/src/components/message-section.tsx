import { ArrowLeft } from "lucide-react"
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"

export type ChatMessage = {
  id: string
  text: string
  fromMe: boolean
  timestamp: string
}

export type ChatThread = {
  name: string
  initials: string
  online: boolean
  messages: ChatMessage[]
}

type MessageSectionProps = {
  activeThread: ChatThread
  onBack?: () => void
}

const MessageSection = ({ activeThread, onBack }: MessageSectionProps) => {
  return (
    <div className="flex h-full min-h-0 w-full flex-col overflow-hidden">
      <header className="flex items-center gap-3 border-b border-border/60 bg-background/80 px-4 py-4 backdrop-blur sm:px-6">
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
            <p className="text-sm text-muted-foreground">{activeThread.online ? "Online • last seen now" : "Last active recently"}</p>
          </div>
        </div>

        <Badge variant="secondary" className="ml-auto">
          {activeThread.online ? "Active" : "Inactive"}
        </Badge>
      </header>

      <ScrollArea className="min-h-0 flex-1 bg-transparent p-4 sm:p-6">
        <div className="space-y-4">
          {activeThread.messages.map((message) => (
            <div key={message.id} className={message.fromMe ? "flex justify-end" : "flex justify-start"}>
              <div
                className={
                  message.fromMe
                    ? "max-w-[75%] rounded-2xl rounded-br-md bg-primary/90 px-4 py-3 text-primary-foreground shadow-sm"
                    : "max-w-[75%] rounded-2xl rounded-bl-md border border-border/50 bg-background/85 px-4 py-3 shadow-sm"
                }
              >
                <p className="text-sm leading-6">{message.text}</p>
                <p className={message.fromMe ? "mt-1 text-[11px] text-primary-foreground/80" : "mt-1 text-[11px] text-muted-foreground"}>
                  {message.timestamp}
                </p>
              </div>
            </div>
          ))}
        </div>
        <ScrollBar orientation="vertical" />
      </ScrollArea>

      <footer className="mt-auto border-t border-border/60 bg-background/80 p-3 backdrop-blur sm:p-4">
        <div className="flex items-center gap-2 rounded-full border border-border bg-background/90 px-3 py-2 shadow-sm">
          <input
            type="text"
            className="flex-1 bg-transparent px-2 py-1 text-sm outline-none placeholder:text-muted-foreground"
            placeholder="Type a message..."
          />
          <button className="rounded-full bg-primary px-3 py-2 text-sm font-medium text-primary-foreground transition hover:bg-primary/90">
            Send
          </button>
        </div>
      </footer>
    </div>
  )
}

export default MessageSection