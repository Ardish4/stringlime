import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "./ui/button"
import { Check, X, Loader } from "lucide-react"
import { useEffect, useState } from "react"
import axios from "axios"

const FriendRequest = () => {
  const [ requests, setRequests ] = useState([])
  const [ loading, setLoading ] = useState(true)
  const [ processingIds, setProcessingIds ] = useState<string[]>([])

  useEffect(() => {
    const fetchRequests = async () => {
      try {
        setLoading(true)
        const res = await axios.get("/api/v1/requests/pending")
        const data = Array.isArray(res?.data?.data) ? res.data.data : []
        setRequests(data)
        console.log(data)
        setLoading(false)
      } catch (err) {
        console.error(err)
        setLoading(false)
      }
    }
    fetchRequests()
  }, [])

  const startProcessing = (id: string) => setProcessingIds(prev => [...prev, id])
  const stopProcessing = (id: string) => setProcessingIds(prev => prev.filter(x => x !== id))

  const handleAcceptRequest = async (requestId: string) => {
    startProcessing(requestId)
    try {
      await axios.post('/api/v1/requests/accept', { requestId })
      setRequests(prev => prev.filter((r: any) => r._id !== requestId))
    } catch (err) {
      console.error('Accept error', err)
    } finally {
      stopProcessing(requestId)
    }
  }

  const handleRejectRequest = async (requestId: string) => {
    startProcessing(requestId)
    try {
      await axios.post('/api/v1/requests/reject', { requestId })
      setRequests(prev => prev.filter((r: any) => r._id !== requestId))
    } catch (err) {
      console.error('Reject error', err)
    } finally {
      stopProcessing(requestId)
    }
  }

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
            <Button variant='destructive' onClick={() => handleRejectRequest(req._id)} disabled={processingIds.includes(req._id)} aria-label={`Reject ${req._id}`}>
              {processingIds.includes(req._id) ? <Loader className="animate-spin" /> : <X />}
            </Button>
            <Button variant='default' onClick={() => handleAcceptRequest(req._id)} disabled={processingIds.includes(req._id)} aria-label={`Accept ${req._id}`}>
              {processingIds.includes(req._id) ? <Loader className="animate-spin" /> : <Check />}
            </Button>
          </div>
        </div>
      ))}

      {/* loading state */}
      {loading ? (
        <div className="flex justify-center items-center">
          <Loader />
        </div>
      ) : null}

      {/* no results fallback */}
      {!loading && requests.length === 0 ? (
        <div className="flex justify-center items-center">
          <p>No notifications found</p>
        </div>
      ) : null}
    </div>
  )
}

export default FriendRequest
