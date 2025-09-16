'use client'

import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { LogIn, X } from 'lucide-react'

interface LimitModalProps {
  isOpen: boolean
  onLogin: () => void
  onStayLoggedOut: () => void
}

const LimitModal: React.FC<LimitModalProps> = ({ isOpen, onLogin, onStayLoggedOut }) => {
  if (!isOpen) return null

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4"
        style={{ backgroundColor: 'rgba(0, 0, 0, 0.5)' }}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
          className="relative w-full max-w-md"
        >
          <div 
            className="p-8 rounded-2xl border shadow-2xl backdrop-blur-sm text-center"
            style={{ 
              backgroundColor: 'var(--card)', 
              borderColor: 'var(--border)',
              boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)'
            }}
          >
            <div className="flex justify-center mb-6">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring", damping: 15, stiffness: 300 }}
                className="w-16 h-16 bg-gradient-to-br from-orange-500 to-red-600 rounded-full flex items-center justify-center"
              >
                <LogIn className="w-8 h-8 text-white" />
              </motion.div>
            </div>

            <motion.h3
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-2xl font-bold mb-3"
              style={{ color: 'var(--foreground)' }}
            >
              Message Limit Reached
            </motion.h3>
            
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-lg leading-relaxed mb-8"
              style={{ color: 'var(--muted-foreground)' }}
            >
              You've reached the free message limit. Sign in to continue chatting with Ena AI or stay logged out to explore other features.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="space-y-4"
            >
              <button
                onClick={onLogin}
                className="w-full py-3 px-6 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white rounded-lg font-medium transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center justify-center space-x-2"
              >
                <LogIn className="w-5 h-5" />
                <span>Sign In to Continue</span>
              </button>
              
              <button
                onClick={onStayLoggedOut}
                className="w-full py-3 px-6 border border-gray-300 hover:bg-gray-50 text-gray-700 rounded-lg font-medium transition-all duration-300 flex items-center justify-center"
                style={{ borderColor: 'var(--border)', color: 'var(--foreground)' }}
              >
                <span>Stay Logged Out</span>
              </button>
            </motion.div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}

export default LimitModal 