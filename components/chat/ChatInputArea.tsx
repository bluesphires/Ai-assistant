import React from 'react'
import ChatInput from './ChatInput'

interface ChatInputAreaProps {
  value: string
  onChange: (value: string) => void
  onSend: () => void
  disabled?: boolean
}

const ChatInputArea: React.FC<ChatInputAreaProps> = ({
  value,
  onChange,
  onSend,
  disabled = false
}) => {
  return (
    <div className="input-area">
      <div className="input-wrapper">
        <ChatInput
          value={value}
          onChange={onChange}
          onSend={onSend}
          disabled={disabled}
        />
        <p className="text-xs text-gray-500 mt-2 text-center hidden sm:block">
          Ena AI can make mistakes. Consider checking important information.
        </p>
      </div>
    </div>
  )
}

export default ChatInputArea 