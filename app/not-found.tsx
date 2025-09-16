'use client'

import React from 'react'
import AnimatedBubbles from '@/components/ui/AnimatedBubbles'

export default function NotFound() {
  return (
    <div className="relative">
      <AnimatedBubbles />
      
      {/* Main Content */}
      <div className="flex items-center justify-center min-h-screen px-4 relative z-10">
        <div className="text-center max-w-2xl mx-auto">
          {/* 404 Number */}
          <div className="mb-8">
            <h1 className="text-9xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent leading-none">
              404
            </h1>
          </div>
          
          {/* Error Message */}
          <div className="mb-8">
            <h2 className="text-3xl font-bold mb-4" style={{ color: 'var(--foreground)' }}>
              Page Not Found
            </h2>
            <p className="text-lg" style={{ color: 'var(--muted-foreground)' }}>
              Oops! The page you're looking for doesn't exist. It might have been moved, deleted, or you entered the wrong URL.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
} 