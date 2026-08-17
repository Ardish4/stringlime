import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "./ui/button"
import { Check, X, Loader } from "lucide-react"
import { useEffect, useState } from "react"
import axios from "axios"

const FriendRequest = () => {
  const [ requests, setRequests ] = useState([])
  const [ loading, setLoading ] = useState(true)

  useEffect(() => {
    const fetchRequests = async () => {
      try {
        setLoading(true)
        const res = await axios.get("/api/v1/requests/pending")
        const data = Array.isArray(res?.data?.data) ? res.data.data : []
        setRequests(data)
        setLoading(false)
      } catch (err) {
        console.error(err)
      }
    }
    fetchRequests()
  }, [])

  return (
    <div>
      {requests.map((req: any) => (
        <div key={req._id} className='flex items-center w-auto p-3 rounded-xl gap-2 hover:bg-accent'>
          <Avatar size='lg'>
            <AvatarImage
              src={req.sender?.avatar || "https://github.com/shadcn.png"}
              alt={req.sender?.username || "user"}
              className="grayscale"
            />
            <AvatarFallback>
              {req.sender?.displayName?.charAt(0)?.toUpperCase() || "U"}
            </AvatarFallback>
          </Avatar>
          <div className='flex flex-col'>
            <p className='font-semibold'>{req.sender?.displayName || "Unknown User"}</p>
            <p className='font-mono text-xs text-muted-foreground'>@{req.sender?.username || "unknown"}</p>
          </div>
          <div className='ml-auto space-x-1'>
            <Button variant='destructive'>
              <X />
            </Button>
            <Button variant='default'>
              <Check />
            </Button>
          </div>
        </div>
      ))}
      {
        loading
        ? <div className="flex justify-center items-center">
          <Loader />
        </div>
        :null
      }
    </div>
  )
}

export default FriendRequest
