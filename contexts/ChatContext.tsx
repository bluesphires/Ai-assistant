'use client'

import React, { createContext, useContext, useEffect, useState } from 'react'
import { apiClient, Chat, Message } from '@/lib/api'

interface ChatContextType {
  chats: Chat[]
  currentChat: Chat | null
  messages: Message[]
  loading: boolean
  initializing: boolean
  error: string | null
  createChat: (title: string, type?: string) => Promise<Chat>
  loadChats: () => Promise<void>
  reloadChats: () => Promise<void>
  selectChat: (chatId: string) => Promise<void>
  sendMessage: (content: string) => Promise<void>
  deleteChat: (chatId: string) => Promise<void>
  archiveChat: (chatId: string, isArchived: boolean) => Promise<void>
  editMessage: (messageId: string, content: string) => Promise<void>
  deleteMessage: (messageId: string) => Promise<void>
  addReaction: (messageId: string, emoji: string) => Promise<void>
  clearError: () => void
}

const ChatContext = createContext<ChatContextType | undefined>(undefined)

export const useChat = () => {
  const context = useContext(ChatContext)
  if (context === undefined) {
    throw new Error('useChat must be used within a ChatProvider')
  }
  return context
}

interface ChatProviderProps {
  children: React.ReactNode
}

export const ChatProvider: React.FC<ChatProviderProps> = ({ children }) => {
  const [chats, setChats] = useState<Chat[]>([])
  const [currentChat, setCurrentChat] = useState<Chat | null>(null)
  const [messages, setMessages] = useState<Message[]>([])
  const [loading, setLoading] = useState(false)
  const [initializing, setInitializing] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // Load chats when user is authenticated
  useEffect(() => {
    const initializeChats = async () => {
      try {
        setInitializing(true)
        // Only load chats if user is authenticated
        if (apiClient.isAuthenticated()) {
          await loadChats()
        } else {
          // Clear chats when user is not authenticated
          setChats([])
          setCurrentChat(null)
          setMessages([])
        }
      } finally {
        setInitializing(false)
      }
    }

    initializeChats()
  }, [])

  const loadChats = async () => {
    try {
      setLoading(true)
      setError(null)
      const response = await apiClient.getChats()
      setChats(response.chats)
    } catch (err: any) {
      setError(err.message || 'Failed to load chats')
    } finally {
      setLoading(false)
    }
  }

  const reloadChats = async () => {
    if (apiClient.isAuthenticated()) {
      await loadChats()
    }
  }

  const createChat = async (title: string, type: string = 'general'): Promise<Chat> => {
    try {
      setLoading(true)
      setError(null)
      const newChat = await apiClient.createChat({
        title,
        type,
        settings: {
          model: 'gpt-3.5-turbo',
          temperature: 0.7,
          maxTokens: 1000,
          systemPrompt: 'You are Ena AI, a helpful and intelligent assistant.'
        }
      })
      
      setChats(prev => [newChat, ...prev])
      setCurrentChat(newChat)
      setMessages([])
      
      return newChat
    } catch (err: any) {
      setError(err.message || 'Failed to create chat')
      throw err
    } finally {
      setLoading(false)
    }
  }

  const selectChat = async (chatId: string) => {
    try {
      setLoading(true)
      setError(null)
      
      const response = await apiClient.getChat(chatId)
      setCurrentChat(response.chat)
      
      // Ensure messages have proper timestamp format
      const formattedMessages = response.messages.map(message => ({
        ...message,
        timestamp: message.createdAt ? new Date(message.createdAt) : new Date()
      }))
      setMessages(formattedMessages)
      
      // Update chat in list if needed
      setChats(prev => prev.map(chat => 
        chat._id === chatId ? response.chat : chat
      ))
    } catch (err: any) {
      setError(err.message || 'Failed to load chat')
    } finally {
      setLoading(false)
    }
  }

  const sendMessage = async (content: string) => {
    if (!currentChat) {
      throw new Error('No chat selected')
    }

    try {
      setLoading(true)
      setError(null)
      
      const response = await apiClient.sendMessage(currentChat._id, { content })
      
      // Ensure messages have proper timestamp format
      const userMessage = {
        ...response.userMessage,
        timestamp: response.userMessage.createdAt ? new Date(response.userMessage.createdAt) : new Date()
      }
      const aiMessage = {
        ...response.aiMessage,
        timestamp: response.aiMessage.createdAt ? new Date(response.aiMessage.createdAt) : new Date()
      }
      
      // Add messages to the list
      setMessages(prev => [...prev, userMessage, aiMessage])
      
      // Update chat in list
      setChats(prev => prev.map(chat => 
        chat._id === currentChat._id 
          ? { ...chat, lastMessageAt: new Date().toISOString(), messageCount: chat.messageCount + 2 }
          : chat
      ))
      
      // Update current chat
      setCurrentChat(prev => prev ? {
        ...prev,
        lastMessageAt: new Date().toISOString(),
        messageCount: prev.messageCount + 2
      } : null)
      
    } catch (err: any) {
      setError(err.message || 'Failed to send message')
      throw err
    } finally {
      setLoading(false)
    }
  }

  const deleteChat = async (chatId: string) => {
    try {
      setLoading(true)
      setError(null)
      
      await apiClient.deleteChat(chatId)
      
      // Remove from chats list
      setChats(prev => prev.filter(chat => chat._id !== chatId))
      
      // Clear current chat if it was deleted
      if (currentChat?._id === chatId) {
        setCurrentChat(null)
        setMessages([])
      }
    } catch (err: any) {
      setError(err.message || 'Failed to delete chat')
    } finally {
      setLoading(false)
    }
  }

  const archiveChat = async (chatId: string, isArchived: boolean) => {
    try {
      setLoading(true)
      setError(null)
      
      const updatedChat = await apiClient.archiveChat(chatId, isArchived)
      
      // Update chat in list
      setChats(prev => prev.map(chat => 
        chat._id === chatId ? updatedChat : chat
      ))
      
      // Update current chat if needed
      if (currentChat?._id === chatId) {
        setCurrentChat(updatedChat)
      }
    } catch (err: any) {
      setError(err.message || 'Failed to archive chat')
    } finally {
      setLoading(false)
    }
  }

  const editMessage = async (messageId: string, content: string) => {
    try {
      setLoading(true)
      setError(null)
      
      const updatedMessage = await apiClient.editMessage(messageId, content)
      
      // Update message in list
      setMessages(prev => prev.map(message => 
        message._id === messageId ? updatedMessage : message
      ))
    } catch (err: any) {
      setError(err.message || 'Failed to edit message')
    } finally {
      setLoading(false)
    }
  }

  const deleteMessage = async (messageId: string) => {
    try {
      setLoading(true)
      setError(null)
      
      await apiClient.deleteMessage(messageId)
      
      // Remove message from list
      setMessages(prev => prev.filter(message => message._id !== messageId))
    } catch (err: any) {
      setError(err.message || 'Failed to delete message')
    } finally {
      setLoading(false)
    }
  }

  const addReaction = async (messageId: string, emoji: string) => {
    try {
      setLoading(true)
      setError(null)
      
      const updatedMessage = await apiClient.addReaction(messageId, emoji)
      
      // Update message in list
      setMessages(prev => prev.map(message => 
        message._id === messageId ? updatedMessage : message
      ))
    } catch (err: any) {
      setError(err.message || 'Failed to add reaction')
    } finally {
      setLoading(false)
    }
  }

  const clearError = () => {
    setError(null)
  }

  const value: ChatContextType = {
    chats,
    currentChat,
    messages,
    loading,
    initializing,
    error,
    createChat,
    loadChats,
    reloadChats,
    selectChat,
    sendMessage,
    deleteChat,
    archiveChat,
    editMessage,
    deleteMessage,
    addReaction,
    clearError,
  }

  return <ChatContext.Provider value={value}>{children}</ChatContext.Provider>
}
