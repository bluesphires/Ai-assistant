'use client'

import React from 'react'

interface DebugInfoProps {
  user: any
  chats: any[]
  loading: boolean
  initializing: boolean
  authLoading: boolean
  showEmptyModal: boolean
}

const DebugInfo: React.FC<DebugInfoProps> = ({ 
  user, 
  chats, 
  loading, 
  initializing, 
  authLoading, 
  showEmptyModal 
}) => {
  if (process.env.NODE_ENV !== 'development') {
    return null
  }

  return (
    <div className="fixed bottom-4 left-4 bg-black bg-opacity-80 text-white p-4 rounded-lg text-xs z-50 max-w-sm">
      <h3 className="font-bold mb-2">Debug Info:</h3>
      <div className="space-y-1">
        <div>User: {user ? '✅' : '❌'}</div>
        <div>Auth Loading: {authLoading ? '✅' : '❌'}</div>
        <div>Chats: {chats.length}</div>
        <div>Loading: {loading ? '✅' : '❌'}</div>
        <div>Initializing: {initializing ? '✅' : '❌'}</div>
        <div>Show Modal: {showEmptyModal ? '✅' : '❌'}</div>
      </div>
    </div>
  )
}

export default DebugInfo


