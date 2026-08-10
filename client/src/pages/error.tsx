import { Link } from 'react-router'
import { Button } from '@/components/ui/button'
import { FileQuestion, Home, ArrowLeft } from 'lucide-react'

const Error = () => {
  return (
    <div className="flex min-h-[80vh] w-full flex-col items-center justify-center px-4 text-center">
      {/* Icon Container with subtle background ring */}
      <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-muted text-muted-foreground shadow-sm">
        <FileQuestion className="h-10 w-10 animate-bounce" />
      </div>

      {/* Error Code & Heading */}
      <span className="text-sm font-semibold uppercase tracking-wider text-primary">
        404 Error
      </span>
      <h1 className="mt-2 text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl">
        Page not found
      </h1>

      {/* Description */}
      <p className="mt-4 max-w-md text-base text-muted-foreground">
        Sorry, we couldn’t find the page you’re looking for. It might have been removed, renamed, or did not exist in the first place.
      </p>

      {/* Action Buttons */}
      <div className="mt-8 flex flex-col sm:flex-row items-center gap-4">
        <Button 
          variant="default" 
          asChild
          className="w-full sm:w-auto"
        >
          <Link to="/">
            <Home className="mr-2 h-4 w-4" />
            Back to Home
          </Link>
        </Button>
        
        <Button 
          variant="outline" 
          onClick={() => window.history.back()}
          className="w-full sm:w-auto"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Go Back
        </Button>
      </div>
    </div>
  )
}

export default Error
