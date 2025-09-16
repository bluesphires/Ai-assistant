import React from 'react'
import { motion } from 'framer-motion'
import Avatar from '@/components/ui/Avatar'

interface MessageProps {
  content: string
  role: 'user' | 'assistant'
  timestamp: Date | string | undefined
  index: number
}

const Message: React.FC<MessageProps> = ({ content, role, timestamp, index }) => {
  // Handle timestamp formatting
  const formatTimestamp = (timestamp: Date | string | undefined) => {
    if (!timestamp) {
      return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
    
    try {
      const date = timestamp instanceof Date ? timestamp : new Date(timestamp)
      return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    } catch (error) {
      console.error('Error formatting timestamp:', error)
      return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  }
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className={`chat-message ${
        role === 'user' ? 'user-message' : 'ai-message'
      }`}
    >
      <div className="message-content">
        <div className="flex items-start space-x-4">
          <Avatar type={role} size="lg" />
          <div className="flex-1 min-w-0">
            <div className="message-text">
              {content.split('\n').map((line, i) => (
                <p key={i} className={i === 0 ? '' : 'mt-3'}>
                  {line}
                </p>
              ))}
            </div>
            <p className="text-xs text-gray-400 mt-3 font-medium">
              {formatTimestamp(timestamp)}
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default Message 