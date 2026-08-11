import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Tooltip, TooltipTrigger, TooltipContent } from '@/components/ui/tooltip'

const ProfileSection = () => {
  return (
    <div className="flex flex-col justify-center items-center">
      <Avatar className="shadow-sm w-24 h-24">
        <AvatarFallback>JD</AvatarFallback>
      </Avatar>
      <p className="font-bold text-base mt-3">John Doe</p>
      <Tooltip>
        <TooltipTrigger asChild>
          <p className="font-mono text-sm text-muted-foreground bg-accent px-3 py-1 mt-2 rounded-full">@john_doe</p>
        </TooltipTrigger>
        <TooltipContent side="bottom">
          <p>Click to copy</p>
        </TooltipContent>
      </Tooltip>
    </div>
  )
}

export default ProfileSection
