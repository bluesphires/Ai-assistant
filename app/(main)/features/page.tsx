'use client'

import React from 'react'
import { ArrowLeft, Sparkles, Zap, Shield, MessageSquare, Bot, Brain, Globe, Lock, Clock, Sun, Moon } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useTheme } from '@/contexts/ThemeContext'
import AnimatedBubbles from '@/components/ui/AnimatedBubbles'

const FeaturesPage = () => {
  const router = useRouter()
  const { theme, toggleTheme } = useTheme()

  const features = [
    {
      icon: Zap,
      title: 'Lightning Fast Responses',
      description: 'Get instant AI responses powered by optimized language models for real-time conversations.',
      color: 'blue'
    },
    {
      icon: Brain,
      title: 'Advanced AI Intelligence',
      description: 'Powered by cutting-edge language models that understand context and provide meaningful responses.',
      color: 'purple'
    },
    {
      icon: Shield,
      title: 'Secure & Private',
      description: 'Your conversations are encrypted and protected with enterprise-grade security measures.',
      color: 'green'
    },
    {
      icon: MessageSquare,
      title: 'Smart Conversations',
      description: 'Context-aware responses that remember your conversation history and preferences.',
      color: 'orange'
    },
    {
      icon: Globe,
      title: 'Multi-Language Support',
      description: 'Communicate in multiple languages with seamless translation and understanding.',
      color: 'indigo'
    },
    {
      icon: Lock,
      title: 'Data Privacy',
      description: 'Your data stays private with no storage of sensitive information or conversation logs.',
      color: 'red'
    },
    {
      icon: Clock,
      title: '24/7 Availability',
                              description: 'Access Ena AI anytime, anywhere with round-the-clock availability.',
      color: 'teal'
    },
    {
      icon: Bot,
      title: 'Customizable AI',
      description: 'Personalize your AI assistant to match your specific needs and preferences.',
      color: 'pink'
    }
  ]

  const getColorClasses = (color: string) => {
    const colors = {
      blue: 'bg-blue-100 text-blue-600',
      green: 'bg-green-100 text-green-600',
      purple: 'bg-purple-100 text-purple-600',
      orange: 'bg-orange-100 text-orange-600',
      indigo: 'bg-indigo-100 text-indigo-600',
      red: 'bg-red-100 text-red-600',
      teal: 'bg-teal-100 text-teal-600',
      pink: 'bg-pink-100 text-pink-600'
    }
    return colors[color as keyof typeof colors] || colors.blue
  }

  return (
    <div className="relative">
      <AnimatedBubbles />

      {/* Main Content */}
      <div className="px-4 py-16 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Features
            </h1>
            <p className="text-xl" style={{ color: 'var(--muted-foreground)' }}>
              Discover what makes Ena AI the perfect chat assistant
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="p-6 rounded-xl border transition-all duration-300 hover:shadow-lg group" style={{ backgroundColor: 'var(--card)', borderColor: 'var(--border)' }}>
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 ${getColorClasses(feature.color)}`}>
                  <feature.icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-semibold mb-3" style={{ color: 'var(--foreground)' }}>{feature.title}</h3>
                <p className="leading-relaxed" style={{ color: 'var(--muted-foreground)' }}>{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default FeaturesPage 