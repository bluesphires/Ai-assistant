'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import WelcomeScreen from '@/components/welcome/WelcomeScreen'
import LoadingSpinner from '@/components/ui/LoadingSpinner'

export default function Home() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)

  const handleStartChat = () => {
    setIsLoading(true)
    // Add a small delay to show the loading state
    setTimeout(() => {
      router.push('/chat')
    }, 500)
  }

  if (isLoading) {
    return <LoadingSpinner message="Preparing your chat experience..." />
  }

  return <WelcomeScreen onStartChat={handleStartChat} isLoading={isLoading} />
} 