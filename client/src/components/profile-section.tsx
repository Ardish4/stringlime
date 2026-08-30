import { useState } from "react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tooltip, TooltipTrigger, TooltipContent } from '@/components/ui/tooltip'
import { Info } from 'lucide-react'
import { Button } from "@/components/ui/button"

type ProfileSectionProps = {
  name?: string
  username?: string
  initials?: string
  avatar?: string
}

const ProfileSection = ({ name = "Unknown", username, initials = "??", avatar }: ProfileSectionProps) => {
  const [copied, setCopied] = useState(false);
  const displayUsername = username ? `@${username}` : "";

  return (
    <div className="flex flex-col justify-center items-center">
      <Avatar className="shadow-sm w-24 h-24">
        {avatar ? <AvatarImage src={avatar} alt={name || "User"} /> : null}
        <AvatarFallback>{initials}</AvatarFallback>
      </Avatar>
      <p className="font-bold text-base mt-3">{name}</p>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            className="font-mono text-sm text-muted-foreground bg-accent px-3 py-1 mt-2 rounded-full"
            disabled={!username}
            onClick={async () => {
              if (!displayUsername) return;
              await navigator.clipboard.writeText(displayUsername)
              setCopied(true)
              setTimeout(() => setCopied(false), 2000)
            }
            }>
            {displayUsername || "No username"}
          </Button>
        </TooltipTrigger>
        <TooltipContent side="bottom">
          <p>Click to copy</p>
        </TooltipContent>
      </Tooltip>
      <div className="my-10 flex justify-center items-center gap-1 text-muted-foreground">
        <Info />
        <span className="text-sm font-bold">More Features coming soon</span>
      </div>
    </div>
  )
}

export default ProfileSection
