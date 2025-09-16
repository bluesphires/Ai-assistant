import React from 'react'
import { cn } from '@/lib/utils'
import { User, Sparkles } from 'lucide-react'

interface AvatarProps {
  type: 'user' | 'ai'
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

const Avatar: React.FC<AvatarProps> = ({ type, size = 'md', className }) => {
  const sizes = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-12 h-12'
  }
  
  const iconSizes = {
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
    lg: 'w-6 h-6'
  }
  
  return (
    <div
      className={cn(
        'flex items-center justify-center flex-shrink-0 shadow-sm rounded-full',
        type === 'user' ? 'user-avatar' : 'ai-avatar',
        sizes[size],
        className
      )}
    >
      {type === 'user' ? (
        <User className={cn('text-white', iconSizes[size])} />
      ) : (
        <Sparkles className={cn('text-white', iconSizes[size])} />
      )}
    </div>
  )
}

export default Avatar 