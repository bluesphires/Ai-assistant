import React from 'react'
import { cn } from '@/lib/utils'

interface TypingIndicatorProps {
  className?: string
}

const TypingIndicator: React.FC<TypingIndicatorProps> = ({ className }) => {
  return (
    <div className={cn('flex space-x-1 items-center', className)}>
      <div 
        className="w-2 h-2 bg-gray-400 rounded-full animate-pulse"
        style={{ animationDelay: '0ms' }}
      />
      <div 
        className="w-2 h-2 bg-gray-400 rounded-full animate-pulse"
        style={{ animationDelay: '150ms' }}
      />
      <div 
        className="w-2 h-2 bg-gray-400 rounded-full animate-pulse"
        style={{ animationDelay: '300ms' }}
      />
    </div>
  )
}

export default TypingIndicator 