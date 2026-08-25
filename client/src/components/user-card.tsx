import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'
import { Button } from './ui/button'
import { Plus } from 'lucide-react'
import { api as axios } from '@/lib/api'

const UserCard = (props: any) => {
  const handleSendRequest = async () => {
    await axios.post("/requests/send", {
      recipientUsername: props.username
    })
  }

  return (
    <div className='flex items-center w-auto border p-3 rounded-xl gap-2'>
      <Avatar size='lg'>
        <AvatarImage
          src="https://github.com/shadcn.png"
          alt="@shadcn"
          className="grayscale"
        />
        <AvatarFallback>CN</AvatarFallback>
      </Avatar>
      <div className='flex flex-col'>
        <p className='font-semibold'>{props.displayName}</p>
        <p className='font-mono text-xs text-muted-foreground'>@{props.username}</p>
      </div>
      <div className='ml-auto'>
        <Button variant='secondary' onClick={handleSendRequest}>
          <Plus />
        </Button>
      </div>
    </div>
  )
}

export default UserCard