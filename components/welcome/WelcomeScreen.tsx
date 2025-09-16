import React from 'react'
import { Plus, Sparkles, Zap, Shield, MessageSquare, Bot, Menu, Moon, Sun } from 'lucide-react'
import Button from '@/components/ui/Button'
import { cn } from '@/lib/utils'
import { useTheme } from '@/contexts/ThemeContext'
import AnimatedBubbles from '@/components/ui/AnimatedBubbles'
import Link from 'next/link'

interface WelcomeScreenProps {
  onStartChat: () => void
  isLoading?: boolean
}

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onStartChat, isLoading = false }) => {
  const { theme, toggleTheme } = useTheme()

  const features = [
    {
      icon: Zap,
      title: 'Lightning Fast',
      description: 'Get instant responses with our optimized AI models',
      color: 'blue'
    },
    {
      icon: Shield,
      title: 'Secure & Private',
      description: 'Your conversations are protected and confidential',
      color: 'green'
    },
    {
      icon: MessageSquare,
      title: 'Smart Conversations',
      description: 'Context-aware responses that understand your needs',
      color: 'purple'
    },
    {
      icon: Bot,
      title: 'AI Powered',
      description: 'Built with the latest artificial intelligence technology',
      color: 'orange'
    }
  ]

  const getColorClasses = (color: string) => {
    const colors = {
      blue: 'bg-blue-100 text-blue-600',
      green: 'bg-green-100 text-green-600',
      purple: 'bg-purple-100 text-purple-600',
      orange: 'bg-orange-100 text-orange-600'
    }
    return colors[color as keyof typeof colors] || colors.blue
  }

  return (
    <div className="relative">
      {/* Animated Background Bubbles */}
      <AnimatedBubbles />

      {/* Main Content */}
      <div className="flex items-center justify-center px-4 py-16 relative z-10">
        <div className="welcome-card">
          <div className="mb-12">
            <div className="w-24 h-24 bg-gradient-to-br from-blue-500 via-purple-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-8 shadow-xl">
              <Sparkles className="w-12 h-12 text-white" />
            </div>
            <h1 className="text-5xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Welcome to Ena AI
            </h1>
            <p className="text-xl mb-4" style={{ color: 'var(--muted-foreground)' }}>Your intelligent AI chat assistant</p>
            <p style={{ color: 'var(--muted-foreground)' }}>Experience the future of conversational AI</p>
          </div>
          
          <div className="feature-grid">
            {features.map((feature, index) => (
              <div key={index} className="feature-item group">
                <div className={cn('w-14 h-14 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300', getColorClasses(feature.color))}>
                  <feature.icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-semibold mb-3" style={{ color: 'var(--foreground)' }}>{feature.title}</h3>
                <p className="leading-relaxed" style={{ color: 'var(--muted-foreground)' }}>{feature.description}</p>
              </div>
            ))}
          </div>
          
          <div className="mt-16">
            <Button
              onClick={onStartChat}
              disabled={isLoading}
              size="lg"
              className="text-lg px-12 py-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <>
                  <div className="w-6 h-6 mr-3 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Loading...
                </>
              ) : (
                <>
                  <Plus className="w-6 h-6 mr-3" />
                  Start New Chat
                </>
              )}
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default WelcomeScreen 