'use client'

import React from 'react'
import { ArrowLeft, Sparkles, HelpCircle, MessageCircle, Mail, Phone, Sun, Moon } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useTheme } from '@/contexts/ThemeContext'
import AnimatedBubbles from '@/components/ui/AnimatedBubbles'

const HelpPage = () => {
  const router = useRouter()
  const { theme, toggleTheme } = useTheme()

  const faqs = [
    {
      question: 'How do I start a new chat?',
      answer: 'Click the "Start New Chat" button on the welcome page or use the "+" button in the sidebar to begin a new conversation with Ena AI.'
    },
    {
      question: 'Is my conversation data secure?',
      answer: 'Yes, all your conversations are encrypted and protected. We prioritize your privacy and do not store sensitive information.'
    },
    {
      question: 'Can I export my chat history?',
      answer: 'Currently, chat export is available for Pro and Enterprise users. You can export your conversations in various formats.'
    },
    {
      question: 'What languages does Chota AI support?',
      answer: 'Ena AI supports multiple languages and can understand and respond in various languages seamlessly.'
    },
    {
      question: 'How do I change the theme?',
      answer: 'Click the sun/moon icon in the header or footer to toggle between light and dark themes.'
    },
    {
      question: 'Is there a mobile app available?',
      answer: 'Mobile app access is available for Pro and Enterprise users. Web access is available for all users.'
    }
  ]

  const supportOptions = [
    {
      icon: MessageCircle,
      title: 'Live Chat',
      description: 'Get instant help from our support team',
      action: 'Start Chat',
      color: 'blue'
    },
    {
      icon: Mail,
      title: 'Email Support',
      description: 'Send us an email and we\'ll respond within 24 hours',
      action: 'Send Email',
      color: 'green'
    },
    {
      icon: Phone,
      title: 'Phone Support',
      description: 'Call us for immediate assistance (Pro & Enterprise only)',
      action: 'Call Now',
      color: 'purple'
    }
  ]

  const getColorClasses = (color: string) => {
    const colors = {
      blue: 'bg-blue-100 text-blue-600',
      green: 'bg-green-100 text-green-600',
      purple: 'bg-purple-100 text-purple-600'
    }
    return colors[color as keyof typeof colors] || colors.blue
  }

  return (
    <div className="relative">
      <AnimatedBubbles />

      {/* Main Content */}
      <div className="px-4 py-16 relative z-10">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Help & Support
            </h1>
            <p className="text-xl" style={{ color: 'var(--muted-foreground)' }}>
              Get help with Ena AI and find answers to common questions
            </p>
          </div>
          
          {/* Support Options */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
            {supportOptions.map((option, index) => (
              <div key={index} className="p-6 rounded-xl border transition-all duration-300 hover:shadow-lg" style={{ backgroundColor: 'var(--card)', borderColor: 'var(--border)' }}>
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${getColorClasses(option.color)}`}>
                  <option.icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-semibold mb-2" style={{ color: 'var(--foreground)' }}>{option.title}</h3>
                <p className="text-sm mb-4" style={{ color: 'var(--muted-foreground)' }}>{option.description}</p>
                <button className="text-sm font-medium" style={{ color: 'var(--primary)' }}>
                  {option.action} →
                </button>
              </div>
            ))}
          </div>
          
          {/* FAQ Section */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold mb-8 text-center" style={{ color: 'var(--foreground)' }}>
              Frequently Asked Questions
            </h2>
            <div className="space-y-6">
              {faqs.map((faq, index) => (
                <div key={index} className="p-6 rounded-xl border" style={{ backgroundColor: 'var(--card)', borderColor: 'var(--border)' }}>
                  <h3 className="text-lg font-semibold mb-3 flex items-center" style={{ color: 'var(--foreground)' }}>
                    <HelpCircle className="w-5 h-5 mr-3 text-blue-500" />
                    {faq.question}
                  </h3>
                  <p className="leading-relaxed" style={{ color: 'var(--muted-foreground)' }}>{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
          
          {/* Contact Section */}
          <div className="text-center p-8 rounded-xl border" style={{ backgroundColor: 'var(--card)', borderColor: 'var(--border)' }}>
            <h2 className="text-2xl font-bold mb-4" style={{ color: 'var(--foreground)' }}>
              Still Need Help?
            </h2>
            <p className="mb-6" style={{ color: 'var(--muted-foreground)' }}>
              Can't find what you're looking for? Our support team is here to help.
            </p>
            <button 
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-3 rounded-lg font-medium transition-all duration-300"
            >
              Contact Support
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default HelpPage 