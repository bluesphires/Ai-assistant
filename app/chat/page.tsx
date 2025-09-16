'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Moon, Sun, Menu } from 'lucide-react'
import Sidebar from '@/components/chat/Sidebar'
import MessagesArea from '@/components/chat/MessagesArea'
import ChatInputArea from '@/components/chat/ChatInputArea'
import EmptyChatModal from '@/components/ui/EmptyChatModal'
import LimitModal from '@/components/ui/LimitModal'
import UserProfileModal from '@/components/ui/UserProfileModal'
import LoadingSpinner from '@/components/ui/LoadingSpinner'

import { useTheme } from '@/contexts/ThemeContext'
import { useAuth } from '@/contexts/AuthContext'
import { useChat } from '@/contexts/ChatContext'

interface Message {
  id: string
  content: string
  role: 'user' | 'assistant'
  timestamp: Date
}

interface Chat {
  id: string
  title: string
  messages: Message[]
  createdAt: Date
}

export default function ChatPage() {
  const router = useRouter()
  const { theme, toggleTheme } = useTheme()
  const { user, logout, loading: authLoading } = useAuth()
  const { 
    chats, 
    currentChat, 
    messages, 
    loading, 
    initializing,
    error,
    createChat, 
    selectChat, 
    sendMessage, 
    deleteChat,
    clearError 
  } = useChat()
  
  const [inputValue, setInputValue] = useState('')
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [isMobile, setIsMobile] = useState(false)
  const [showEmptyModal, setShowEmptyModal] = useState(false)
  const [showLimitModal, setShowLimitModal] = useState(false)
  const [showProfileModal, setShowProfileModal] = useState(false)
  const [pageLoading, setPageLoading] = useState(true)

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024)
      setSidebarOpen(window.innerWidth >= 1024)
    }
    
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  // Handle page loading state
  useEffect(() => {
    const timer = setTimeout(() => {
      setPageLoading(false)
    }, 1000) // Show loading for 1 second

    return () => clearTimeout(timer)
  }, [])

  // Check if user is authenticated
  useEffect(() => {
    if (!user) {
      router.push('/signin')
    }
  }, [user, router])

  // Show empty modal if no chats
  useEffect(() => {
    if (chats.length === 0 && !loading && !initializing) {
      setShowEmptyModal(true)
    } else if (chats.length > 0) {
      setShowEmptyModal(false)
    }
  }, [chats.length, loading, initializing, user, authLoading])

  const createNewChat = async () => {
    try {
      setShowEmptyModal(false)
      await createChat('New Chat')
      if (isMobile) setSidebarOpen(false)
    } catch (err) {
      console.error('Failed to create chat:', err)
      setShowEmptyModal(true) // Show modal again if creation fails
    }
  }

  const handleDeleteChat = async (chatId: string) => {
    try {
      await deleteChat(chatId)
    } catch (err) {
      console.error('Failed to delete chat:', err)
    }
  }

  const handleSendMessage = async () => {
    if (!inputValue.trim() || !currentChat || loading) return

    try {
      await sendMessage(inputValue)
      setInputValue('')
    } catch (err) {
      console.error('Failed to send message:', err)
    }
  }

  const handleLogin = () => {
    setShowLimitModal(false)
    router.push('/signin')
  }

  const handleStayLoggedOut = () => {
    setShowLimitModal(false)
  }

  const handleLogout = async () => {
    try {
      await logout()
      router.push('/')
    } catch (err) {
      console.error('Logout failed:', err)
    }
  }

  const handleUpdateProfile = async (data: { name: string; email: string }) => {
    try {
      // This would be implemented when we add profile update functionality
      console.log('Profile update:', data)
    } catch (err) {
      console.error('Profile update failed:', err)
    }
  }

  const handleUpgradePlan = () => {
    setShowProfileModal(false)
    router.push('/pricing')
  }



  if (authLoading) {
    return <LoadingSpinner message="Checking authentication..." />
  }

  if (!user) {
    // Redirect to signin page
    router.push('/signin')
    return <LoadingSpinner message="Redirecting to sign in..." />
  }

  if (pageLoading || initializing) {
    return <LoadingSpinner message="Loading your chat interface..." />
  }

  if (!currentChat) {
    return (
      <div className="min-h-screen" style={{ backgroundColor: 'var(--background)' }}>
        <EmptyChatModal 
          isOpen={showEmptyModal} 
          onStartNewChat={createNewChat}
          isLoading={loading}
        />
        {/* Fallback if modal doesn't show */}
        {!showEmptyModal && (
          <div className="flex items-center justify-center min-h-screen">
            <div className="text-center">
              <h2 className="text-2xl font-bold mb-4" style={{ color: 'var(--foreground)' }}>
                Welcome to Ena AI
              </h2>
              <p className="mb-6" style={{ color: 'var(--muted-foreground)' }}>
                Start your first conversation with AI
              </p>
              <button
                onClick={createNewChat}
                disabled={loading}
                className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white rounded-lg font-medium transition-all duration-300 disabled:opacity-50"
              >
                {loading ? 'Creating...' : 'Start New Chat'}
              </button>
            </div>
          </div>
        )}
      </div>
    )
  }

  return (
    <div className="min-h-screen">
      <Sidebar
        chats={chats}
        currentChat={currentChat}
        onNewChat={createNewChat}
        onSelectChat={selectChat}
        onDeleteChat={handleDeleteChat}
        isOpen={sidebarOpen}
        onToggle={() => setSidebarOpen(!sidebarOpen)}
        isMobile={isMobile}
        isLoggedIn={!!user}
        userName={user?.name || 'User'}
        userPlan={user?.subscription?.plan || 'Free Plan'}
        userEmail={user?.email || 'user@example.com'}
        onLogout={handleLogout}
        onOpenProfile={() => setShowProfileModal(true)}
      />

      <div className="lg:hidden fixed top-0 left-0 right-0 z-40 px-4 py-3 border-b" style={{ backgroundColor: 'var(--background)', borderColor: 'var(--border)' }}>
        <div className="flex items-center justify-between">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 rounded-lg transition-colors"
            style={{ color: 'var(--muted-foreground)' }}
            title="Toggle sidebar"
          >
            <Menu className="w-5 h-5" />
          </button>
          
          <h1 className="text-lg font-semibold" style={{ color: 'var(--foreground)' }}>
            Ena AI
          </h1>
          
          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg transition-colors"
            style={{ color: 'var(--muted-foreground)' }}
            title={theme === 'dark' ? "Switch to light mode" : "Switch to dark mode"}
          >
            {theme === 'dark' ? (
              <Sun className="w-5 h-5" />
            ) : (
              <Moon className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      <button
        onClick={toggleTheme}
        className="fixed top-6 right-6 z-50 p-3 rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl hidden lg:block"
        style={{ 
          color: 'var(--muted-foreground)',
          backgroundColor: 'var(--card)',
          border: '1px solid var(--border)'
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.color = 'var(--foreground)'
          e.currentTarget.style.backgroundColor = 'var(--accent)'
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.color = 'var(--muted-foreground)'
          e.currentTarget.style.backgroundColor = 'var(--card)'
        }}
        title={theme === 'dark' ? "Switch to light mode" : "Switch to dark mode"}
      >
        {theme === 'dark' ? (
          <Sun className="w-5 h-5" />
        ) : (
          <Moon className="w-5 h-5" />
        )}
      </button>

      <div className="main-content">
        <MessagesArea
          messages={messages}
          isLoading={loading}
        />

        <ChatInputArea
          value={inputValue}
          onChange={setInputValue}
          onSend={handleSendMessage}
          disabled={loading}
        />
      </div>

      <EmptyChatModal 
        isOpen={showEmptyModal} 
        onStartNewChat={createNewChat}
        isLoading={loading}
      />

      <LimitModal
        isOpen={showLimitModal}
        onLogin={handleLogin}
        onStayLoggedOut={handleStayLoggedOut}
      />

      {error && (
        <div className="fixed top-4 right-4 bg-red-500 text-white px-6 py-3 rounded-lg shadow-lg z-50">
          <div className="flex items-center justify-between">
            <span>{error}</span>
            <button onClick={clearError} className="ml-4 text-white hover:text-gray-200">
              ×
            </button>
          </div>
        </div>
      )}

      <UserProfileModal
        isOpen={showProfileModal}
        onClose={() => setShowProfileModal(false)}
        userName={user?.name || 'User'}
        userPlan={user?.subscription?.plan || 'Free Plan'}
        userEmail={user?.email || 'user@example.com'}
        onUpdateProfile={handleUpdateProfile}
        onUpgradePlan={handleUpgradePlan}
      />


    </div>
  )
} 