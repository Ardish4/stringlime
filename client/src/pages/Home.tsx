import { useMemo, useState } from "react"

import ChatList from "@/components/chat-list"
import MessageSection, { type ChatThread } from "@/components/message-section"

const messageThreads: Record<string, ChatThread> = {
  ava: {
    name: "Ava Chen",
    initials: "AC",
    online: true,
    messages: [
      { id: "1", text: "Hey! I’ve wrapped the latest UI polish and I’m ready for review.", fromMe: false, timestamp: "09:24" },
      { id: "2", text: "Perfect — I’ll take a look in a few minutes and send feedback.", fromMe: true, timestamp: "09:25" },
      { id: "3", text: "Amazing. I also added a few extra states for the mobile sidebar so it feels more natural.", fromMe: false, timestamp: "09:27" },
      { id: "4", text: "That sounds perfect. I’ll test it on both small and large screens next.", fromMe: true, timestamp: "09:29" },
      { id: "5", text: "Please let me know if you want any animation tweaks before we ship.", fromMe: false, timestamp: "09:31" },
      { id: "6", text: "I’m happy with it. Let’s keep the interaction simple and polished.", fromMe: true, timestamp: "09:33" },
      { id: "7", text: "Absolutely. I’ll also make sure the transitions feel smooth on lower-end devices.", fromMe: false, timestamp: "09:35" },
      { id: "8", text: "That’s a great idea. I’ll run some tests on older phones and tablets.", fromMe: true, timestamp: "09:37" },
      { id: "9", text: "Thanks! I’ll also check the performance on different browsers.", fromMe: false, timestamp: "09:39" },
    ],
  },
  david: {
    name: "David Kim",
    initials: "DK",
    online: false,
    messages: [
      { id: "1", text: "The deployment build is green. 🚀", fromMe: false, timestamp: "08:41" },
      { id: "2", text: "Great news. I’ll share the release checklist shortly.", fromMe: true, timestamp: "08:43" },
      { id: "3", text: "Perfect. I’ll keep an eye on the rollout monitor.", fromMe: false, timestamp: "08:45" },
      { id: "4", text: "Let’s make sure we capture any regressions from the latest patch.", fromMe: true, timestamp: "08:47" },
      { id: "5", text: "Absolutely. I’ll update the incident notes once the smoke tests finish.", fromMe: false, timestamp: "08:49" },
    ],
  },
  sophia: {
    name: "Sophia Patel",
    initials: "SP",
    online: false,
    messages: [
      { id: "1", text: "I sent the updated color palette over.", fromMe: false, timestamp: "Yesterday" },
      { id: "2", text: "Thanks — I’m reviewing the darker tones now.", fromMe: true, timestamp: "Yesterday" },
      { id: "3", text: "The contrast feels much better in the new setup.", fromMe: false, timestamp: "Yesterday" },
    ],
  },
  marco: {
    name: "Marco Ruiz",
    initials: "MR",
    online: false,
    messages: [
      { id: "1", text: "Let’s sync on the mobile handoff tomorrow.", fromMe: false, timestamp: "Mon" },
      { id: "2", text: "Sounds good. I’ll bring the final notes and screens.", fromMe: true, timestamp: "Mon" },
      { id: "3", text: "Perfect. We can use the morning slot so we have more room to iterate.", fromMe: false, timestamp: "Mon" },
    ],
  },
  nina: {
    name: "Nina Alvarez",
    initials: "NA",
    online: true,
    messages: [
      { id: "1", text: "The new landing page copy is ready for approval.", fromMe: false, timestamp: "Sun" },
      { id: "2", text: "I’m checking the latest revision now.", fromMe: true, timestamp: "Sun" },
      { id: "3", text: "Let me know if you want any wording adjusted before publishing.", fromMe: false, timestamp: "Sun" },
      { id: "4", text: "I’ll send a final pass once I’ve reviewed the CTA hierarchy.", fromMe: true, timestamp: "Sun" },
    ],
  },
  jules: {
    name: "Jules Carter",
    initials: "JC",
    online: false,
    messages: [
      { id: "1", text: "I uploaded the latest QA notes to the shared drive.", fromMe: false, timestamp: "Sun" },
      { id: "2", text: "Excellent. I’ll review them before the afternoon check-in.", fromMe: true, timestamp: "Sun" },
      { id: "3", text: "Great. I also added a short summary so the context is easy to scan.", fromMe: false, timestamp: "Sun" },
    ],
  },
  mika: {
    name: "Mika Singh",
    initials: "MS",
    online: true,
    messages: [
      { id: "1", text: "Can you confirm the revised timeline for the sprint?", fromMe: false, timestamp: "Sat" },
      { id: "2", text: "Yes — I’ll send the plan before lunch.", fromMe: true, timestamp: "Sat" },
      { id: "3", text: "Perfect. I’ll align the next milestone with that schedule.", fromMe: false, timestamp: "Sat" },
    ],
  },
  oliver: {
    name: "Oliver Brooks",
    initials: "OB",
    online: false,
    messages: [
      { id: "1", text: "I’m heading into the design review now.", fromMe: false, timestamp: "Fri" },
      { id: "2", text: "Great — I’ll be available if anything needs a quick decision.", fromMe: true, timestamp: "Fri" },
      { id: "3", text: "Perfect. I’ll bring the latest notes from the previous session.", fromMe: false, timestamp: "Fri" },
    ],
  },
  maya: {
    name: "Maya Ortiz",
    initials: "MO",
    online: true,
    messages: [
      { id: "1", text: "The prototype feels much more polished today.", fromMe: false, timestamp: "Fri" },
      { id: "2", text: "I agree. The navigation feels much smoother now.", fromMe: true, timestamp: "Fri" },
      { id: "3", text: "The transitions are especially nice on mobile.", fromMe: false, timestamp: "Fri" },
      { id: "4", text: "I’m glad you noticed. I wanted the interactions to feel effortless.", fromMe: true, timestamp: "Fri" },
    ],
  },
  leo: {
    name: "Leo Nguyen",
    initials: "LN",
    online: false,
    messages: [
      { id: "1", text: "I left a few comments in the Figma file.", fromMe: false, timestamp: "Thu" },
      { id: "2", text: "I’ll review them right away and respond in the thread.", fromMe: true, timestamp: "Thu" },
      { id: "3", text: "Perfect. I’ll be available if you want to discuss them live.", fromMe: false, timestamp: "Thu" },
    ],
  },
}

const Home = () => {
  const [selectedChatId, setSelectedChatId] = useState<string | null>(null)

  const activeThread = useMemo(() => messageThreads[selectedChatId ?? "ava"] ?? messageThreads.ava, [selectedChatId])

  return (
    <div className="flex h-[100dvh] flex-col overflow-hidden bg-background text-foreground md:flex-row">
      <aside className={selectedChatId ? "hidden md:block md:h-screen md:w-[360px] md:flex-shrink-0" : "block h-full w-full md:block md:h-screen md:w-[360px] md:flex-shrink-0"}>
        <ChatList
          chats={Object.entries(messageThreads).map(([id, thread]) => ({
            id,
            name: thread.name,
            message: thread.messages[thread.messages.length - 1]?.text ?? "",
            timestamp: thread.messages[thread.messages.length - 1]?.timestamp ?? "",
            initials: thread.initials,
            unreadCount: id === "ava" ? 2 : id === "nina" ? 3 : id === "maya" ? 4 : id === "mika" ? 1 : 0,
            online: thread.online,
            active: id === selectedChatId,
          }))}
          selectedChatId={selectedChatId}
          onSelectChat={(chatId) => setSelectedChatId(chatId)}
        />
      </aside>

      <main className={selectedChatId ? "flex h-full min-h-0 flex-1 flex-col border-t border-border/60 bg-[radial-gradient(circle_at_top_left,_rgba(15,118,110,0.12),_transparent_48%),linear-gradient(135deg,_rgba(255,255,255,0.96),_rgba(240,253,250,0.95))] dark:bg-[radial-gradient(circle_at_top_left,_rgba(45,212,191,0.16),_transparent_48%),linear-gradient(135deg,_rgba(15,23,42,0.98),_rgba(3,7,18,0.98))] md:flex md:h-screen md:min-h-0 md:border-t-0" : "hidden h-full min-h-0 flex-1 flex-col border-t border-border/60 bg-[radial-gradient(circle_at_top_left,_rgba(15,118,110,0.12),_transparent_48%),linear-gradient(135deg,_rgba(255,255,255,0.96),_rgba(240,253,250,0.95))] dark:bg-[radial-gradient(circle_at_top_left,_rgba(45,212,191,0.16),_transparent_48%),linear-gradient(135deg,_rgba(15,23,42,0.98),_rgba(3,7,18,0.98))] md:flex md:h-screen md:min-h-0 md:border-t-0"}>
        <MessageSection activeThread={activeThread} onBack={() => setSelectedChatId(null)} />
      </main>
    </div>
  )
}

export default Home
