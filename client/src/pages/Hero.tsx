import { Button } from "@/components/ui/button"
import { MessageSquare, Zap, ArrowRight, Send, MoreVertical } from "lucide-react"

// Optional: Custom SVG GitHub Icon if lucide-react 'Github' fails
const GithubIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.2c3-.3 6-1.6 6-6.5a5.5 5.5 0 0 0-1.5-3.8 5.5 5.5 0 0 0-.1-3.8s-1.2-.4-3.9 1.4a13.3 13.3 0 0 0-7 0c-2.7-1.8-3.9-1.4-3.9-1.4a5.5 5.5 0 0 0-.1 3.8 5.5 5.5 0 0 0-1.5 3.8c0 4.8 3 6.2 6 6.5a4.8 4.8 0 0 0-1 3.2v4" />
  </svg>
)

export default function Hero() {
  return (
    // Fixed screen container: takes exactly 100vh, prevents scroll, uses theme background
    <div className="h-screen w-full select-none overflow-hidden bg-background flex flex-col font-sans">
      
      {/* Minimal Navigation */}
      <header className="flex-none flex items-center justify-between px-6 py-5 lg:px-10">
        <div className="flex items-center gap-2 text-xl font-bold tracking-tighter text-foreground">
          <div className="w-8 h-8 bg-primary rounded-xl flex items-center justify-center shadow-sm shadow-primary/20">
            <MessageSquare className="w-4 h-4 text-primary-foreground" />
          </div>
          Stringlime
        </div>
        {/* <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
          <a href="#features" className="hover:text-foreground transition-colors">Features</a>
          <a href="#stack" className="hover:text-foreground transition-colors">MERN Stack</a>
          <a href="#github" className="hover:text-foreground transition-colors">Open Source</a>
        </nav> */}
        <div className="flex items-center gap-4">
          <Button variant="ghost" className="hidden sm:inline-flex text-foreground">
            <a href="/login">Log In</a>
          </Button>
          <Button className="font-semibold shadow-sm">
            <a href="/signup">Sign Up</a>
          </Button>
        </div>
      </header>

      {/* Main Hero Content */}
      <main className="flex-1 flex items-center justify-center container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center w-full">
          
          {/* Left Column: Copy & CTAs */}
          <div className="flex flex-col gap-6 max-w-2xl z-10">
            <div className="inline-flex items-center rounded-full border border-teal-500/30 bg-teal-500/10 px-3 py-1 text-sm font-medium text-teal-600 dark:text-teal-400 w-fit">
              <Zap className="w-4 h-4 mr-2 fill-current" />
              Real-time MERN Stack Application
            </div>
            
            <h1 className="text-5xl lg:text-6xl xl:text-7xl font-extrabold tracking-tight text-foreground leading-[1.1]">
              Conversations that <br />
              {/* Uses theme primary and a chart color to create an integrated gradient */}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-[var(--color-chart-2)]">
                flow instantly.
              </span>
            </h1>
            
            <p className="text-lg text-muted-foreground leading-relaxed max-w-lg">
              Experience zero-latency messaging with Stringlime. Built with React, Node.js, and WebSockets for communities that demand speed and reliability.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center gap-4 pt-2">
              <Button size="lg" className="w-full sm:w-auto gap-2 h-12 px-8 text-base shadow-lg shadow-primary/25">
                Start Chatting <ArrowRight className="w-4 h-4" />
              </Button>
              <Button size="lg" variant="outline" className="w-full sm:w-auto gap-2 h-12 px-8 text-base">
                <GithubIcon className="w-4 h-4" />
                <a href="" target="_blank" rel="noopener noreferrer">View Source</a>
              </Button>
            </div>
          </div>

          {/* Right Column: Interactive-looking Chat Mockup */}
          <div className="relative hidden lg:flex justify-end items-center h-full w-full max-w-lg mx-auto xl:max-w-xl">
            {/* Ambient Background Glow mapped to primary theme color */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] bg-primary/20 rounded-full blur-3xl -z-10"></div>

            {/* Chat UI Card */}
            <div className="w-full bg-card border border-border rounded-2xl shadow-2xl overflow-hidden flex flex-col h-[520px] ring-1 ring-border/50 transform rotate-2 hover:rotate-0 transition-transform duration-500 ease-out">
              
              {/* Chat Header */}
              <div className="p-4 border-b border-border flex items-center justify-between bg-muted/30 backdrop-blur-sm">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold text-sm shadow-sm">
                      JD
                    </div>
                    <div className="absolute bottom-0 right-0 w-3 h-3 bg-primary border-2 border-card rounded-full"></div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-sm text-card-foreground">Jane Doe</h3>
                    <p className="text-xs text-muted-foreground">Typing...</p>
                  </div>
                </div>
                <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground">
                  <MoreVertical className="w-4 h-4" />
                </Button>
              </div>

              {/* Chat Messages */}
              <div className="flex-1 p-5 flex flex-col gap-4 overflow-y-auto bg-background/50">
                
                {/* Incoming Message */}
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-muted flex-shrink-0" />
                  <div className="bg-muted p-3 rounded-2xl rounded-tl-sm shadow-sm text-sm border border-border max-w-[85%] text-foreground">
                    Hey! How is the new MERN stack project going?
                  </div>
                </div>
                
                {/* Outgoing Message */}
                <div className="flex items-start gap-3 flex-row-reverse">
                  <div className="bg-primary text-primary-foreground p-3 rounded-2xl rounded-tr-sm shadow-sm text-sm max-w-[85%]">
                    Almost done! The Socket.io integration is incredibly fast on Stringlime ⚡
                  </div>
                </div>

                {/* Typing Indicator */}
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-primary flex-shrink-0" />
                  <div className="bg-muted p-3 rounded-2xl rounded-tl-sm shadow-sm text-sm border border-border max-w-[85%]">
                    <div className="flex items-center gap-1.5 mb-1">
                      <span className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                      <span className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                      <span className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                    </div>
                  </div>
                </div>
              </div>

              {/* Chat Input Area */}
              <div className="p-4 border-t border-border bg-card">
                <div className="relative flex items-center">
                  <input
                    type="text"
                    placeholder="Message Jane..."
                    className="w-full bg-muted/50 border border-transparent rounded-full pl-4 pr-12 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-ring focus:border-input transition-all text-foreground placeholder:text-muted-foreground"
                    readOnly
                  />
                  <Button size="icon" className="absolute right-1.5 rounded-full h-8 w-8">
                    <Send className="w-3.5 h-3.5" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
          
        </div>
      </main>
    </div>
  )
}