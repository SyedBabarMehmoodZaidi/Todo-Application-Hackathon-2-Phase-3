// MessageInput.tsx - Input field with send button
'use client';

import React, { useState } from 'react';
import { Send } from 'lucide-react';

interface MessageInputProps {
  onSubmit: (content: string) => void;
  disabled: boolean;
  placeholder?: string;
  inputRef?: React.Ref<HTMLInputElement>;
}

const MessageInput: React.FC<MessageInputProps> = ({
  onSubmit,
  disabled,
  placeholder = "Type your message...",
  inputRef
}) => {
  const [inputValue, setInputValue] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Validate message content
    const trimmedValue = inputValue.trim();
    if (!trimmedValue) return; // Empty message

    // Check content length (1-2000 characters as per data model)
    if (trimmedValue.length < 1 || trimmedValue.length > 2000) {
      alert('Message must be between 1 and 2000 characters');
      return;
    }

    if (!disabled) {
      onSubmit(trimmedValue);
      setInputValue('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex items-center p-4 border-t" role="form" aria-label="Message input form">
      <input
        ref={inputRef}
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        placeholder={placeholder}
        disabled={disabled}
        className="flex-grow px-4 py-2 border rounded-l-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100"
        aria-label="Type your message"
        aria-describedby="message-input-help"
      />
      <button
        type="submit"
        disabled={disabled || !inputValue.trim()}
        className="px-4 py-2 bg-blue-500 text-white rounded-r-lg hover:bg-blue-600 disabled:bg-blue-300 disabled:cursor-not-allowed flex items-center"
        aria-label="Send message"
      >
        <Send size={18} aria-hidden="true" />
      </button>
      <div id="message-input-help" className="sr-only">
        Press Enter to submit your message
      </div>
    </form>
  );
};

export default MessageInput;