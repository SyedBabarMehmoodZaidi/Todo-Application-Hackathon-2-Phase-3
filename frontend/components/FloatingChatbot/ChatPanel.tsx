// ChatPanel.tsx - Main chat interface with expandable/collapsible functionality
'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import MessageHistory from './MessageHistory';
import MessageInput from './MessageInput';
import { ChatMessage } from './types';

interface ChatPanelProps {
  isOpen: boolean;
  onClose: () => void;
  messages: ChatMessage[];
  onSendMessage: (content: string) => void;
  isLoading: boolean;
  closeButtonRef?: React.Ref<HTMLButtonElement>;
}

const ChatPanel: React.FC<ChatPanelProps> = ({
  isOpen,
  onClose,
  messages,
  onSendMessage,
  isLoading,
  closeButtonRef
}) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 50, scale: 0.8 }}
          transition={{ duration: 0.25 }} // Under 300ms as required
          className="
            fixed bottom-20 right-4 z-50 w-80 sm:w-96 max-w-[calc(100vw-2rem)]
            h-[500px] max-h-[70vh] sm:h-[550px] flex flex-col
            bg-white rounded-xl shadow-xl border border-gray-200
            overflow-hidden
          "
          role="dialog"
          aria-modal="true"
          aria-labelledby="chat-panel-title"
        >
          {/* Header */}
          <div className="flex items-center justify-between p-4 bg-gradient-to-r from-blue-500 to-blue-600 text-white">
            <h3 id="chat-panel-title" className="font-semibold">AI Todo Assistant</h3>
            <button
              ref={closeButtonRef}
              onClick={onClose}
              className="p-1 rounded-full hover:bg-blue-400 transition-colors"
              aria-label="Close chat panel"
            >
              <X size={20} aria-hidden="true" />
            </button>
          </div>

          {/* Message History */}
          <div className="flex-grow overflow-hidden">
            <MessageHistory messages={messages} scrollToBottom={true} />
          </div>

          {/* Input Area */}
          <MessageInput
            onSubmit={onSendMessage}
            disabled={isLoading}
            placeholder="Ask about Todo features..."
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ChatPanel;