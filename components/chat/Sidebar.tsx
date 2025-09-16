import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Trash2, User, LogOut } from 'lucide-react'
import { cn } from '@/lib/utils'

interface Chat {
  id: string
  title: string
  messages: Message[]
  createdAt: Date
}

interface Message {
  id: string
  content: string
  role: 'user' | 'assistant'
  timestamp: Date
}

interface SidebarProps {
  chats: Chat[]
  currentChat: Chat | null
  onNewChat: () => void
  onSelectChat: (chat: Chat) => void
  onDeleteChat: (chatId: string) => void
  isOpen: boolean
  onToggle: () => void
  isMobile: boolean
  isLoggedIn?: boolean
  userName?: string
  userPlan?: string
  userEmail?: string
  onLogout?: () => void
  onOpenProfile?: () => void
}

const Sidebar: React.FC<SidebarProps> = ({
  chats,
  currentChat,
  onNewChat,
  onSelectChat,
  onDeleteChat,
  isOpen,
  onToggle,
  isMobile,
  isLoggedIn = false,
  userName = 'John Doe',
  userPlan = 'Free Plan',
  userEmail = 'john.doe@example.com',
  onLogout,
  onOpenProfile
}) => {
  return (
    <>
      <div className={cn(
        'sidebar',
        isMobile && 'lg:hidden',
        !isMobile && 'hidden lg:flex'
      )}>
        <div className="sidebar-header">
          <button
            onClick={onNewChat}
            className="new-chat-btn"
          >
            <Plus className="w-5 h-5 mr-2" />
            New Chat
          </button>
        </div>
        
        <div className="chat-list">
          {chats.map(chat => (
            <div
              key={chat.id}
              className={cn('chat-item', currentChat?.id === chat.id && 'active')}
              onClick={() => {
                onSelectChat(chat)
                if (isMobile) onToggle()
              }}
            >
              <div className="flex-1 min-w-0">
                <p className="chat-title">
                  {chat.title}
                </p>
                <p className="chat-meta">
                  {chat.messages?.length || 0} messages
                </p>
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  onDeleteChat(chat.id)
                }}
                className="delete-btn"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>

        <div className="sidebar-footer">
          <div className="user-profile">
            <div 
              className="flex items-center space-x-3 p-4 border-t cursor-pointer transition-colors" 
              style={{ borderColor: 'var(--border)' }}
              onClick={onOpenProfile}
            >
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                <User className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate" style={{ color: 'var(--foreground)' }}>
                  {userName}
                </p>
                <p className="text-xs truncate" style={{ color: 'var(--muted-foreground)' }}>
                  {userPlan}
                </p>
              </div>
              {isLoggedIn && onLogout && (
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    onLogout()
                  }}
                  className="p-2 rounded-lg transition-colors hover:bg-red-100"
                  style={{ color: 'var(--muted-foreground)' }}
                  title="Sign out"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && isMobile && (
          <>
            <motion.div
              initial={{ x: -320 }}
              animate={{ x: 0 }}
              exit={{ x: -320 }}
              transition={{ type: "spring", damping: 20, stiffness: 300 }}
              className="sidebar lg:hidden"
            >
              <div className="sidebar-header">
                <button
                  onClick={onNewChat}
                  className="new-chat-btn"
                >
                  <Plus className="w-5 h-5 mr-2" />
                  New Chat
                </button>
              </div>
              
              <div className="chat-list">
                {chats.map(chat => (
                  <div
                    key={chat.id}
                    className={cn('chat-item', currentChat?.id === chat.id && 'active')}
                    onClick={() => {
                      onSelectChat(chat)
                      onToggle()
                    }}
                  >
                    <div className="flex-1 min-w-0">
                      <p className="chat-title">
                        {chat.title}
                      </p>
                      <p className="chat-meta">
                        {chat.messages?.length || 0} messages
                      </p>
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        onDeleteChat(chat.id)
                      }}
                      className="delete-btn"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>

              <div className="sidebar-footer">
                <div className="user-profile">
                  <div 
                    className="flex items-center space-x-3 p-4 border-t cursor-pointer transition-colors" 
                    style={{ borderColor: 'var(--border)' }}
                    onClick={onOpenProfile}
                  >
                    <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                      <User className="w-5 h-5 text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate" style={{ color: 'var(--foreground)' }}>
                        {userName}
                      </p>
                      <p className="text-xs truncate" style={{ color: 'var(--muted-foreground)' }}>
                        {userPlan}
                      </p>
                    </div>
                    {isLoggedIn && onLogout && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation()
                          onLogout()
                        }}
                        className="p-2 rounded-lg transition-colors hover:bg-red-100"
                        style={{ color: 'var(--muted-foreground)' }}
                        title="Sign out"
                      >
                        <LogOut className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-black bg-opacity-50 z-30 lg:hidden"
              onClick={onToggle}
            />
          </>
        )}
      </AnimatePresence>
    </>
  )
}

export default Sidebar 