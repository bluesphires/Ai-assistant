import React, { useRef, useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Message from './Message'
import TypingIndicator from '@/components/ui/TypingIndicator'
import Avatar from '@/components/ui/Avatar'
import { Sparkles } from 'lucide-react'

interface Message {
  _id?: string
  id?: string
  content: string
  role: 'user' | 'assistant'
  timestamp?: Date
  createdAt?: string
}

interface MessagesAreaProps {
  messages: Message[]
  isLoading: boolean
}

const MessagesArea: React.FC<MessagesAreaProps> = ({ messages, isLoading }) => {
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  return (
    <div className="messages-area">
      {messages.length === 0 && !isLoading ? (
        <div className="flex items-center justify-center min-h-[calc(100vh-200px)]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center max-w-md mx-auto px-4"
          >
            {/* Icon */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", damping: 15, stiffness: 300 }}
              className="flex justify-center mb-6"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                <Sparkles className="w-8 h-8 text-white" />
              </div>
            </motion.div>

            {/* Content */}
            <motion.h3
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-2xl font-bold mb-3"
              style={{ color: 'var(--foreground)' }}
            >
              Start New Chat
            </motion.h3>
            
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-lg leading-relaxed"
              style={{ color: 'var(--muted-foreground)' }}
            >
              Begin a conversation with your favorite AI assistant, Ena AI. Ask questions, get help, or just chat!
            </motion.p>
          </motion.div>
        </div>
      ) : (
        <>
          <AnimatePresence>
            {messages.map((message, index) => (
              <Message
                key={message._id || message.id || index}
                content={message.content}
                role={message.role}
                timestamp={message.timestamp || (message.createdAt ? new Date(message.createdAt) : undefined)}
                index={index}
              />
            ))}
          </AnimatePresence>
          
          {isLoading && (
            <div className="chat-message ai-message">
              <div className="message-content">
                <div className="flex items-start space-x-4">
                  <Avatar type="ai" size="lg" />
                  <div className="flex-1">
                    <TypingIndicator />
                  </div>
                </div>
              </div>
            </div>
          )}
        </>
      )}
      
      <div ref={messagesEndRef} />
    </div>
  )
}

export default MessagesArea 