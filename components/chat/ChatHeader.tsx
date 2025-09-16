import React from 'react'
import { Menu, Moon, Sun } from 'lucide-react'

interface ChatHeaderProps {
  title: string
  onToggleSidebar: () => void
  onToggleTheme: () => void
  theme: 'light' | 'dark'
}

const ChatHeader: React.FC<ChatHeaderProps> = ({ title, onToggleSidebar, onToggleTheme, theme }) => {
  return (
    <div className="chat-header">
      <button
        onClick={onToggleSidebar}
        className="sidebar-toggle"
      >
        <Menu className="w-5 h-5" />
      </button>
      <h2 
        className="text-lg font-semibold"
        style={{ color: 'var(--foreground)' }}
      >
        {title}
      </h2>
      <button
        onClick={onToggleTheme}
        className="p-2 rounded-lg transition-colors"
        style={{ 
          color: 'var(--muted-foreground)',
          backgroundColor: 'transparent'
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.color = 'var(--foreground)'
          e.currentTarget.style.backgroundColor = 'var(--accent)'
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.color = 'var(--muted-foreground)'
          e.currentTarget.style.backgroundColor = 'transparent'
        }}
        title={theme === 'dark' ? "Switch to light mode" : "Switch to dark mode"}
      >
        {theme === 'dark' ? (
          <Sun className="w-5 h-5" />
        ) : (
          <Moon className="w-5 h-5" />
        )}
      </button>
    </div>
  )
}

export default ChatHeader 