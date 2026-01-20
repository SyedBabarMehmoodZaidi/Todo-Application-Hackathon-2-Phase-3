// ChatIcon.tsx - Floating robot icon in bottom-right corner
'use client';

import React from 'react';
import { Bot } from 'lucide-react';
import { motion } from 'framer-motion';

interface ChatIconProps {
  isOpen: boolean;
  onClick: () => void;
  hasUnreadMessages?: boolean;
  buttonRef?: React.Ref<HTMLButtonElement>;
}

const ChatIcon: React.FC<ChatIconProps> = ({
  isOpen,
  onClick,
  hasUnreadMessages = false,
  buttonRef
}) => {
  return (
    <motion.button
      ref={buttonRef}
      onClick={onClick}
      className={`
        fixed bottom-4 right-4 z-50 w-14 h-14 rounded-full shadow-lg
        flex items-center justify-center
        ${isOpen
          ? 'bg-red-500 hover:bg-red-600'
          : 'bg-blue-500 hover:bg-blue-600'}
        text-white transition-colors duration-300
        focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50
        border-2 border-white
      `}
      aria-label={isOpen ? "Close chat" : "Open chat"}
      aria-expanded={isOpen}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onClick();
        }
      }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
    >
      <div className="relative">
        <Bot size={24} aria-hidden="true" />
        {hasUnreadMessages && (
          <span
            className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full flex items-center justify-center text-xs text-white"
            aria-label="unread messages"
            role="status"
          ></span>
        )}
      </div>
    </motion.button>
  );
};

export default ChatIcon;