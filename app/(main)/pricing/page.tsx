'use client'

import React from 'react'
import { ArrowLeft, Sparkles, Check, Sun, Moon } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useTheme } from '@/contexts/ThemeContext'
import AnimatedBubbles from '@/components/ui/AnimatedBubbles'

const PricingPage = () => {
  const router = useRouter()
  const { theme, toggleTheme } = useTheme()

  const plans = [
    {
      name: 'Free',
      price: '$0',
      period: 'forever',
      description: 'Perfect for getting started with AI chat',
      features: [
        '100 messages per month',
        'Basic AI responses',
        'Standard support',
        'Web access only'
      ],
      popular: false,
      color: 'blue'
    },
    {
      name: 'Pro',
      price: '$19',
      period: 'per month',
      description: 'For power users and professionals',
      features: [
        'Unlimited messages',
        'Advanced AI models',
        'Priority support',
        'Mobile app access',
        'Custom AI personalities',
        'Export conversations'
      ],
      popular: true,
      color: 'purple'
    },
    {
      name: 'Enterprise',
      price: '$99',
      period: 'per month',
      description: 'For teams and organizations',
      features: [
        'Everything in Pro',
        'Team collaboration',
        'Admin dashboard',
        'API access',
        'Custom integrations',
        'Dedicated support',
        'SLA guarantee'
      ],
      popular: false,
      color: 'green'
    }
  ]

  const getColorClasses = (color: string) => {
    const colors = {
      blue: 'bg-blue-500',
      purple: 'bg-purple-500',
      green: 'bg-green-500'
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
              Pricing
            </h1>
            <p className="text-xl" style={{ color: 'var(--muted-foreground)' }}>
              Choose the perfect plan for your AI chat needs
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {plans.map((plan, index) => (
              <div 
                key={index} 
                className={`relative p-8 rounded-xl border transition-all duration-300 hover:shadow-lg ${
                  plan.popular ? 'ring-2 ring-purple-500' : ''
                }`}
                style={{ backgroundColor: 'var(--card)', borderColor: 'var(--border)' }}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-purple-500 text-white px-4 py-1 rounded-full text-sm font-medium">
                      Most Popular
                    </span>
                  </div>
                )}
                
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold mb-2" style={{ color: 'var(--foreground)' }}>{plan.name}</h3>
                  <div className="mb-4">
                    <span className="text-4xl font-bold" style={{ color: 'var(--foreground)' }}>{plan.price}</span>
                    <span className="text-lg" style={{ color: 'var(--muted-foreground)' }}>/{plan.period}</span>
                  </div>
                  <p className="text-sm" style={{ color: 'var(--muted-foreground)' }}>{plan.description}</p>
                </div>
                
                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center space-x-3">
                      <Check className="w-5 h-5 text-green-500 flex-shrink-0" />
                      <span className="text-sm" style={{ color: 'var(--foreground)' }}>{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <button 
                  className={`w-full py-3 px-6 rounded-lg font-medium transition-all duration-300 ${
                    plan.popular 
                      ? 'bg-purple-500 hover:bg-purple-600 text-white shadow-lg hover:shadow-xl transform hover:scale-105' 
                      : 'border hover:shadow-lg transform hover:scale-105 hover:bg-accent'
                  }`}
                  style={{ 
                    color: plan.popular ? 'white' : 'var(--foreground)',
                    borderColor: plan.popular ? 'transparent' : 'var(--border)',
                    backgroundColor: plan.popular ? undefined : 'var(--card)'
                  }}
                >
                  {plan.name === 'Free' ? 'Get Started' : 'Choose Plan'}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default PricingPage 