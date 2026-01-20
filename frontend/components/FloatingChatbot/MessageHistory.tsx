// MessageHistory.tsx - Display conversation history
'use client';

import React, { useEffect, useRef } from 'react';
import { ChatMessage } from './types';

interface MessageHistoryProps {
  messages: ChatMessage[];
  scrollToBottom: boolean;
}

const MessageHistory: React.FC<MessageHistoryProps> = ({ messages, scrollToBottom }) => {
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollToBottom && messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, scrollToBottom]);

  return (
    <div
      className="flex flex-col h-full overflow-y-auto p-4 space-y-4 bg-gray-50 rounded-lg"
      role="log"
      aria-live="polite"
      aria-label="Message history"
    >
      {messages.length === 0 ? (
        <div className="flex justify-center items-center h-full text-gray-500">
          <p role="status">No messages yet. Start a conversation!</p>
        </div>
      ) : (
        messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${
              message.sender === 'user' ? 'justify-end' : 'justify-start'
            }`}
            role="listitem"
            aria-label={`${message.sender} said: ${message.content}`}
          >
            <div
              className={`max-w-xs md:max-w-md px-4 py-2 rounded-lg ${
                message.sender === 'user'
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-200 text-gray-800'
              }`}
              role="article"
              aria-roledescription="message"
            >
              <div className={`${message.sender === 'user' ? 'text-white' : 'text-gray-800'} whitespace-pre-wrap`}>
                {message.content}
              </div>
              <div className={`text-xs mt-1 ${
                message.sender === 'user' ? 'text-blue-100' : 'text-gray-500'
              }`}>
                {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </div>
            </div>
          </div>
        ))
      )}
      <div ref={messagesEndRef} aria-hidden="true" />
    </div>
  );
};

export default MessageHistory;