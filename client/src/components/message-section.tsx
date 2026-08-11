import { ArrowLeft, EllipsisVertical } from "lucide-react"
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetFooter,
  SheetTitle,
  SheetDescription,
  SheetClose,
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
  name: string
  initials: string
  online: boolean
  messages: ChatMessage[]
}

type MessageSectionProps = {
  activeThread: ChatThread
  onBack?: () => void
}

const messages: ChatMessage[] = [
  {
    id: "1",
    text: "Hey, how's it going?",
    fromMe: false,
    timestamp: "2023-08-01T10:00:00Z",
  },
  {
    id: "2",
    text: "It's going well, thanks for asking!",
    fromMe: true,
    timestamp: "2023-08-01T10:02:00Z",
  },
  {
    id: "3",
    text: "What about you?",
    fromMe: false,
    timestamp: "2023-08-01T10:03:00Z",
  },
  {
    id: "4",
    text: "I'm doing great! Just working on a new project.",
    fromMe: true,
    timestamp: "2023-08-01T10:05:00Z",
  },
  {
    id: "5",
    text: "That's awesome! What kind of project is it?",
    fromMe: false,
    timestamp: "2023-08-01T10:06:00Z",
  },
  {
    id: "6",
    text: "It's a web application for managing tasks and projects.",
    fromMe: true,
    timestamp: "2023-08-01T10:08:00Z",
  },
  {
    id: "7",
    text: "Sounds interesting! I'd love to see it when it's ready.",
    fromMe: false,
    timestamp: "2023-08-01T10:09:00Z",
  },
  {
    id: "8",
    text: "Absolutely! I'll send you a link once it's live.",
    fromMe: true,
    timestamp: "2023-08-01T10:10:00Z",
  },
  {
    id: "9",
    text: "Great! Looking forward to it.",
    fromMe: false,
    timestamp: "2023-08-01T10:11:00Z",
  }
]

const MessageSection = ({ activeThread, onBack }: MessageSectionProps) => {
  return (
    <div className="flex h-full min-h-0 w-full flex-col overflow-hidden">
      <header className="flex items-center gap-3 border-b border-border/60 bg-background/50 px-4 py-3 backdrop-blur sm:px-6">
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
            <ProfileSection />
            <SheetFooter>
              <Separator />
              <Button variant="destructive">Block</Button>
            </SheetFooter>
          </SheetContent>
        </Sheet>
      </header>

      <ScrollArea className="min-h-0 flex-1 bg-transparent p-4 sm:p-6">
        <div className="space-y-4">
          <div className="flex w-full flex-col gap-4 ">
            {messages.map((message) => (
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
            
            {/* <Marker role="status">
              <MarkerContent className="shimmer">
                <span className="font-medium">Oliver</span> is typing...
              </MarkerContent>
            </Marker> */}
          </div>
        </div>
        <ScrollBar orientation="vertical" />
      </ScrollArea>

      <footer className="mt-auto border-t border-border/60 bg-background/50 p-3 backdrop-blur sm:p-3">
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