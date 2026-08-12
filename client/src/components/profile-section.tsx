import { useState } from "react"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Tooltip, TooltipTrigger, TooltipContent } from '@/components/ui/tooltip'
import { Info } from 'lucide-react'
import { Button } from "@/components/ui/button"

const ProfileSection = () => {
  const [copied, setCopied] = useState(false);
  const username = "@john_doe";
  return (
    <div className="flex flex-col justify-center items-center">
      <Avatar className="shadow-sm w-24 h-24">
        <AvatarFallback>JD</AvatarFallback>
      </Avatar>
      <p className="font-bold text-base mt-3">John Doe</p>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            className="font-mono text-sm text-muted-foreground bg-accent px-3 py-1 mt-2 rounded-full"
            onClick={async () => {
              await navigator.clipboard.writeText(username)
              setCopied(true)
              setTimeout(() => setCopied(false), 2000)
            }
          }>
            @john_doe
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
