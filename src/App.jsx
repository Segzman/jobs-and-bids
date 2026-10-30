import { useState, useEffect, useCallback } from 'react'
import { useAuth } from './hooks/useAuth'
import { AuthScreen } from './components/Auth/AuthScreen'
import { AppShell } from './components/Layout/AppShell'
import { JobManager } from './components/CRM/JobManager'
import { UserProfile } from './components/Profile/UserProfile'
import { useDeck } from './hooks/useDeck'
import { SwipeDeck } from './components/Deck/SwipeDeck'
import { ChatList } from './components/Messaging/ChatList'
import { ChatThread } from './components/Messaging/ChatThread'
import { ServiceRequestForm } from './components/Homeowner/ServiceRequestForm'
import { Plus } from 'lucide-react'

function App() {
  const { session, loading: authLoading, isPro, isHomeowner } = useAuth()
  const [activeView, setActiveView] = useState('feed')
  const [selectedThreadId, setSelectedThreadId] = useState(null)
  const [isRequestFormOpen, setIsRequestFormOpen] = useState(false)

  // Mock threads for now - in real app, fetch from Supabase
  const [threads, setThreads] = useState([
    { id: '1', name: 'Marisol Vega', job: 'EV Charger Install', lastMessage: 'Can you do Tuesday?', lastActive: '2m', unread: true, messages: [] },
    { id: '2', name: 'Kai Romero', job: 'Deep Clean', lastMessage: 'Sounds good!', lastActive: '1h', unread: false, messages: [] }
  ])

  // Mock CRM state
  const [jobs, setJobs] = useState([
    { id: 1, client: 'Marisol Vega', title: 'EV Charger Install', status: 'In Progress', date: 'Oct 24', amount: '$1,200', nextStep: 'Final Inspection' },
    { id: 2, client: 'David Chen', title: 'Panel Upgrade', status: 'Scheduled', date: 'Oct 28', amount: '$3,500', nextStep: 'Material Pickup' },
  ])

  const [invoices, setInvoices] = useState([
    { id: 101, client: 'Marisol Vega', amount: '$600.00', status: 'Paid', date: 'Oct 15' },
  ])

  // Determine which deck to show based on persona
  const deckType = isPro ? 'requests' : 'pros'
  const {
    cards,
    activeCard,
    nextCard,
    loading: deckLoading,
    isFinished,
    swipe
  } = useDeck(deckType)

  // Reset view when persona changes
  useEffect(() => {
    setActiveView('feed')
  }, [isPro, isHomeowner])

  const handleThreadSelect = (id) => {
    setSelectedThreadId(id)
  }

  const handleBackToThreads = () => {
    setSelectedThreadId(null)
  }

  const handleSendMessage = (content, type = 'text') => {
    // If it's an invoice/estimate, add to CRM state
    if (type === 'invoice' || type === 'estimate') {
      const data = JSON.parse(content)
      const newInvoice = {
        id: Date.now(),
        client: threads.find(t => t.id === selectedThreadId)?.name || 'Unknown',
        amount: `$${data.total.toFixed(2)}`,
        status: type === 'invoice' ? 'Unpaid' : 'Pending',
        date: new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit' })
      }
      setInvoices(prev => [newInvoice, ...prev])
    }

    setThreads(prev => prev.map(t =>
      t.id === selectedThreadId
        ? {
          ...t,
          lastMessage: type === 'text' ? content : `Sent ${type}`,
          lastActive: 'Just now',
          messages: [...t.messages, { id: Date.now(), text: content, type, from: 'self' }]
        }
        : t
    ))
  }

  // Live message from Supabase realtime (postgres_changes on `messages`)
  const handleLiveMessage = useCallback((threadId, row) => {
    if (!row) return
    setThreads(prev => prev.map(t =>
      t.id === threadId
        ? {
          ...t,
          lastMessage: row.content ?? '',
          lastActive: 'Just now',
          unread: true,
          messages: t.messages.some(m => m.id === row.id)
            ? t.messages
            : [...t.messages, { id: row.id, text: row.content, type: 'text', from: 'them' }]
        }
        : t
    ))
  }, [])

  const handleServiceRequest = (data) => {
    console.log('New Service Request:', data)
    // In a real app, we'd save this to Supabase 'job_requests' table
    // For now, we'll just close the modal
    setIsRequestFormOpen(false)
  }

  if (authLoading) {
    return (
      <div className="h-screen w-full flex items-center justify-center bg-slate-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600" />
      </div>
    )
  }

  if (!session) {
    return <AuthScreen />
  }

  const handleSwipe = (dir) => {
    swipe(dir)
    if (dir === 'right') {
      // Simulate a match (50% chance)
      if (Math.random() > 0.5) {
        const matchedCard = cards[activeCard]
        if (!matchedCard) return

        const newThread = {
          id: `new_${Date.now()}`,
          name: matchedCard.title || matchedCard.name, // Title for jobs, Name for pros
          job: isPro ? matchedCard.title : 'New Inquiry',
          avatar: matchedCard.image,
          lastMessage: 'It\'s a Match! Say hello.',
          lastActive: 'Just now',
          unread: true,
          messages: []
        }

        setThreads(prev => [newThread, ...prev])
        // In a real app, we'd show a "It's a Match" modal here
      }
    }
  }

  const renderContent = () => {
    switch (activeView) {
      case 'feed':
        return (
          <>
            <SwipeDeck
              cards={cards}
              activeCard={activeCard}
              nextCard={nextCard}
              onSwipe={handleSwipe}
              loading={deckLoading}
              isFinished={isFinished}
            />
            {isHomeowner && (
              <button
                onClick={() => setIsRequestFormOpen(true)}
                className="fixed bottom-24 right-6 w-14 h-14 bg-blue-600 text-white rounded-full shadow-lg shadow-blue-300 flex items-center justify-center hover:bg-blue-700 hover:scale-105 active:scale-95 transition-all z-40"
              >
                <Plus size={28} strokeWidth={2.5} />
              </button>
            )}
          </>
        )
      case 'messages':
        if (selectedThreadId) {
          const thread = threads.find(t => t.id === selectedThreadId)
          return <ChatThread thread={thread} onBack={handleBackToThreads} onSend={handleSendMessage} onLiveMessage={handleLiveMessage} isPro={isPro} />
        }
        return <ChatList threads={threads} onSelect={handleThreadSelect} />
      case 'ops':
        return <JobManager jobs={jobs} invoices={invoices} />
      case 'account':
        return <UserProfile />
      default:
        return null
    }
  }

  return (
    <AppShell activeView={activeView} onNavigate={setActiveView} isPro={isPro}>
      {renderContent()}
      <ServiceRequestForm
        isOpen={isRequestFormOpen}
        onClose={() => setIsRequestFormOpen(false)}
        onSubmit={handleServiceRequest}
      />
    </AppShell>
  )
}

export default App
