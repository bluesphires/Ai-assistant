'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { User, Crown, Settings, Edit, X, Check, ArrowRight } from 'lucide-react'

interface UserProfileModalProps {
  isOpen: boolean
  onClose: () => void
  userName: string
  userPlan: string
  userEmail?: string
  onUpdateProfile: (data: { name: string; email: string }) => void
  onUpgradePlan: () => void
}

const UserProfileModal: React.FC<UserProfileModalProps> = ({
  isOpen,
  onClose,
  userName,
  userPlan,
  userEmail = '',
  onUpdateProfile,
  onUpgradePlan
}) => {
  const [isEditing, setIsEditing] = useState(false)
  const [editData, setEditData] = useState({
    name: userName,
    email: userEmail
  })

  const handleSave = () => {
    onUpdateProfile(editData)
    setIsEditing(false)
  }

  const handleCancel = () => {
    setEditData({ name: userName, email: userEmail })
    setIsEditing(false)
  }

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
            className="rounded-2xl border shadow-2xl backdrop-blur-sm"
            style={{ 
              backgroundColor: 'var(--card)', 
              borderColor: 'var(--border)',
              boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)'
            }}
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b" style={{ borderColor: 'var(--border)' }}>
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                  <User className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold" style={{ color: 'var(--foreground)' }}>
                    {userName}
                  </h3>
                  <p className="text-sm" style={{ color: 'var(--muted-foreground)' }}>
                    {userEmail || 'guest@example.com'}
                  </p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="p-2 rounded-lg transition-colors hover:bg-gray-100"
                style={{ color: 'var(--muted-foreground)' }}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content */}
            <div className="p-6 space-y-6">
              {/* Edit Name Section */}
              <div className="space-y-4">
                {isEditing ? (
                  <div className="space-y-3">
                    <label className="block text-sm font-medium" style={{ color: 'var(--foreground)' }}>
                      Edit Name
                    </label>
                    <input
                      type="text"
                      value={editData.name}
                      onChange={(e) => setEditData(prev => ({ ...prev, name: e.target.value }))}
                      className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
                      style={{ 
                        backgroundColor: 'var(--input)',
                        borderColor: 'var(--border)',
                        color: 'var(--foreground)'
                      }}
                    />
                    <div className="flex space-x-2">
                      <button
                        onClick={handleSave}
                        className="flex-1 py-2 px-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white rounded-lg font-medium transition-all duration-300 flex items-center justify-center space-x-2"
                      >
                        <Check className="w-4 h-4" />
                        <span>Save</span>
                      </button>
                      <button
                        onClick={handleCancel}
                        className="flex-1 py-2 px-4 border rounded-lg font-medium transition-colors"
                        style={{ borderColor: 'var(--border)', color: 'var(--foreground)' }}
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <button
                    onClick={() => setIsEditing(true)}
                    className="w-full py-3 px-4 border rounded-lg font-medium transition-colors flex items-center justify-center space-x-2"
                    style={{ borderColor: 'var(--border)', color: 'var(--foreground)' }}
                  >
                    <Edit className="w-4 h-4" />
                    <span>Edit Name</span>
                  </button>
                )}
              </div>

              {/* Current Plan */}
              <div className="space-y-4">
                <h4 className="text-sm font-medium" style={{ color: 'var(--foreground)' }}>
                  Current Plan
                </h4>
                
                <div className="p-4 border rounded-lg" style={{ borderColor: 'var(--border)', backgroundColor: 'var(--input)' }}>
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center">
                      <Crown className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <p className="font-medium" style={{ color: 'var(--foreground)' }}>
                        {userPlan === 'Free Plan' ? 'Free' : userPlan}
                      </p>
                      {userPlan === 'Free Plan' ? (
                        <button
                          onClick={onUpgradePlan}
                          className="text-sm text-blue-600 hover:text-blue-700 transition-colors cursor-pointer"
                        >
                          Upgrade Plan
                        </button>
                      ) : (
                        <p className="text-sm" style={{ color: 'var(--muted-foreground)' }}>
                          Premium features unlocked
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Upgrade Plan Button */}
              {userPlan === 'Free Plan' && (
                <button
                  onClick={onUpgradePlan}
                  className="w-full py-3 px-6 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white rounded-lg font-medium transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center justify-center space-x-2"
                >
                  <Crown className="w-5 h-5" />
                  <span>Upgrade Plan</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              )}


            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}

export default UserProfileModal 