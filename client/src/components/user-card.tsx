import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'
import { Button } from './ui/button'
import { Plus } from 'lucide-react'

const UserCard = () => {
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
        <p className='font-semibold'>John Doe</p>
        <p className='font-mono text-xs text-muted-foreground'>@john_doe</p>
      </div>
      <div className='ml-auto'>
        <Button variant='secondary'>
          <Plus />
        </Button>
      </div>
    </div>
  )
}

export default UserCard