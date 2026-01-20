// FloatingChatbot.tsx - Main wrapper component
'use client';

import React, { useState, useEffect, useRef } from 'react';
import { v4 as uuidv4 } from 'uuid';
import ChatIcon from './ChatIcon';
import ChatPanel from './ChatPanel';
import ErrorBoundary from './ErrorBoundary';
import { sendQuestionToGemini, isApiKeyConfigured } from './gemini-service';
import { filterResponse, isQuestionOnTopic } from './context-filter';
import { ChatMessage } from './types';

const FloatingChatbot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);

  // Maximum number of messages to keep in history to prevent memory leaks
  const MAX_MESSAGE_HISTORY = 100;
  const [isLoading, setIsLoading] = useState(false);
  const [hasUnreadMessages, setHasUnreadMessages] = useState(false);
  const chatIconRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Check if API key is configured
  useEffect(() => {
    if (!isApiKeyConfigured()) {
      const apiKeyWarning: ChatMessage = {
        id: uuidv4(),
        sender: 'bot',
        content: 'Please configure your Gemini API key in the environment variables.',
        timestamp: new Date(),
        status: 'received'
      };
      setMessages([apiKeyWarning]);
    }
  }, []);

  // Toggle chat panel open/close
  const toggleChat = () => {
    setIsOpen(!isOpen);
    if (!isOpen) {
      setHasUnreadMessages(false);
      // Focus the close button when opening the panel
      setTimeout(() => {
        if (closeButtonRef.current) {
          closeButtonRef.current.focus();
        }
      }, 100); // Small delay to ensure the component is rendered
    } else {
      // Focus the chat icon when closing the panel
      setTimeout(() => {
        if (chatIconRef.current) {
          chatIconRef.current.focus();
        }
      }, 100); // Small delay to ensure the component is rendered
    }
  };

  // Handle sending a message
  const handleSendMessage = async (content: string) => {
    // Add user message to chat
    const userMessage: ChatMessage = {
      id: uuidv4(),
      sender: 'user',
      content,
      timestamp: new Date(),
      status: 'sent'
    };

    setMessages(prev => {
      const updatedMessages = [...prev, userMessage];
      // Limit the number of messages to prevent memory leaks
      if (updatedMessages.length > MAX_MESSAGE_HISTORY) {
        return updatedMessages.slice(-MAX_MESSAGE_HISTORY);
      }
      return updatedMessages;
    });
    setIsLoading(true);

    try {
      // Check if the question is on-topic
      if (!isQuestionOnTopic(content)) {
        // If off-topic, respond with context-restricted message
        const offTopicResponse: ChatMessage = {
          id: uuidv4(),
          sender: 'bot',
          content: "I can only help with questions related to Todo application features and usage. Please ask something about managing tasks, organizing your work, or using the Todo app features.",
          timestamp: new Date(),
          status: 'received'
        };

        setMessages(prev => {
          const updatedMessages = [...prev, offTopicResponse];
          // Limit the number of messages to prevent memory leaks
          if (updatedMessages.length > MAX_MESSAGE_HISTORY) {
            return updatedMessages.slice(-MAX_MESSAGE_HISTORY);
          }
          return updatedMessages;
        });
      } else {
        // Call Gemini API
        const rawResponse = await sendQuestionToGemini(content);

        // Filter the response to ensure it's relevant
        const filteredResponse = filterResponse(rawResponse);

        // Add AI response to chat
        const aiMessage: ChatMessage = {
          id: uuidv4(),
          sender: 'bot',
          content: filteredResponse.processedContent,
          timestamp: new Date(),
          status: 'received'
        };

        setMessages(prev => {
          const updatedMessages = [...prev, aiMessage];
          // Limit the number of messages to prevent memory leaks
          if (updatedMessages.length > MAX_MESSAGE_HISTORY) {
            return updatedMessages.slice(-MAX_MESSAGE_HISTORY);
          }
          return updatedMessages;
        });
      }
    } catch (error) {
      console.error('Error sending message:', error);

      // Add error message to chat
      const errorMessage: ChatMessage = {
        id: uuidv4(),
        sender: 'bot',
        content: 'Sorry, I encountered an error processing your request. Please try again later.',
        timestamp: new Date(),
        status: 'error'
      };

      setMessages(prev => {
        const updatedMessages = [...prev, errorMessage];
        // Limit the number of messages to prevent memory leaks
        if (updatedMessages.length > MAX_MESSAGE_HISTORY) {
          return updatedMessages.slice(-MAX_MESSAGE_HISTORY);
        }
        return updatedMessages;
      });
    } finally {
      setIsLoading(false);
      setHasUnreadMessages(true);
    }
  };

  // Close chat when pressing Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  return (
    <ErrorBoundary>
      <>
        <ChatIcon
          isOpen={isOpen}
          onClick={toggleChat}
          hasUnreadMessages={hasUnreadMessages}
          buttonRef={chatIconRef}
        />
        <ChatPanel
          isOpen={isOpen}
          onClose={toggleChat}
          messages={messages}
          onSendMessage={handleSendMessage}
          isLoading={isLoading}
          closeButtonRef={closeButtonRef}
        />
      </>
    </ErrorBoundary>
  );
};

export default FloatingChatbot;