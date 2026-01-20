'use client';

import { useState, useRef, useEffect } from 'react';
import { authClient } from '@/lib/auth';

interface Message {
  id: string;
  content: string;
  sender: 'user' | 'ai';
  timestamp: Date;
}

interface Conversation {
  id: string;
  title: string;
  created_at: string;
  updated_at: string;
}

const ChatInterface = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [selectedConversation, setSelectedConversation] = useState<string | null>(null);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Load conversations on component mount
  useEffect(() => {
    loadConversations();
  }, []);

  // Load messages when a conversation is selected
  useEffect(() => {
    if (selectedConversation) {
      loadConversationMessages(selectedConversation);
    } else {
      // Show welcome message when no conversation is selected
      setMessages([
        { id: 'welcome', content: 'Hello! I\'m your AI assistant. How can I help you manage your todos today?', sender: 'ai', timestamp: new Date() }
      ]);
    }
  }, [selectedConversation]);

  // Scroll to bottom of messages when new messages arrive
  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const loadConversations = async () => {
    try {
      const session = await authClient.getSession();
      if (!session) {
        throw new Error('User not authenticated');
      }

      const response = await fetch('/api/v1/conversations', {
        headers: {
          'Authorization': `Bearer ${session.accessToken}`,
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`Failed to fetch conversations: ${response.statusText}`);
      }

      const data = await response.json();
      setConversations(data);
    } catch (error) {
      console.error('Error loading conversations:', error);
    }
  };

  const loadConversationMessages = async (conversationId: string) => {
    try {
      const session = await authClient.getSession();
      if (!session) {
        throw new Error('User not authenticated');
      }

      const response = await fetch(`/api/v1/conversations/${conversationId}/messages`, {
        headers: {
          'Authorization': `Bearer ${session.accessToken}`,
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`Failed to fetch messages: ${response.statusText}`);
      }

      const data = await response.json();

      // Convert API messages to our Message format
      const formattedMessages: Message[] = data.map((msg: any) => ({
        id: msg.id,
        content: msg.content,
        sender: msg.message_type === 'user' ? 'user' : 'ai',
        timestamp: new Date(msg.timestamp)
      }));

      setMessages(formattedMessages);
    } catch (error) {
      console.error('Error loading conversation messages:', error);
      setMessages([
        { id: 'error', content: 'Sorry, I encountered an error loading the conversation.', sender: 'ai', timestamp: new Date() }
      ]);
    }
  };

  const createNewConversation = async () => {
    try {
      const session = await authClient.getSession();
      if (!session) {
        throw new Error('User not authenticated');
      }

      // Create a new conversation with a default title
      const newConversation = {
        title: `Conversation ${new Date().toLocaleString()}`
      };

      const response = await fetch('/api/v1/conversations', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${session.accessToken}`
        },
        body: JSON.stringify(newConversation)
      });

      if (!response.ok) {
        throw new Error(`Failed to create conversation: ${response.statusText}`);
      }

      const data = await response.json();

      // Add the new conversation to our list
      setConversations(prev => [...prev, data]);

      // Select the new conversation
      setSelectedConversation(data.id);

      // Clear messages for the new conversation
      setMessages([]);

      return data.id;
    } catch (error) {
      console.error('Error creating conversation:', error);
      throw error;
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!inputValue.trim()) return;

    // If no conversation is selected, create a new one
    let conversationId = selectedConversation;
    if (!conversationId) {
      conversationId = await createNewConversation();
    }

    // Add user message to the chat
    const userMessage: Message = {
      id: Date.now().toString(),
      content: inputValue,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    try {
      // Get auth token
      const session = await authClient.getSession();
      if (!session) {
        throw new Error('User not authenticated');
      }

      // Send the message to the AI endpoint with conversation context
      const response = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${session.accessToken}`
        },
        body: JSON.stringify({
          user_input: inputValue,
          conversation_id: conversationId
        })
      });

      if (!response.ok) {
        throw new Error(`Failed to get AI response: ${response.statusText}`);
      }

      const data = await response.json();

      // Add AI response to the chat
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: data.response,
        sender: 'ai',
        timestamp: new Date()
      };

      setMessages(prev => [...prev, aiMessage]);
    } catch (error) {
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: 'Sorry, I encountered an error processing your request.',
        sender: 'ai',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex h-[600px] max-w-6xl mx-auto bg-card rounded-lg shadow-sm border border-border overflow-hidden">
      {/* Conversation Sidebar */}
      <div className="w-64 bg-card border-r border-border flex flex-col">
        <div className="p-4 border-b border-border">
          <h3 className="font-semibold text-foreground">Conversations</h3>
          <button
            onClick={createNewConversation}
            className="mt-2 w-full bg-primary text-primary-foreground text-sm py-2 px-3 rounded-md hover:bg-primary/90 transition-colors"
          >
            + New
          </button>
        </div>
        <div className="flex-1 overflow-y-auto">
          {conversations.map((conv) => (
            <div
              key={conv.id}
              onClick={() => setSelectedConversation(conv.id)}
              className={`p-3 cursor-pointer text-sm border-b border-border ${
                selectedConversation === conv.id
                  ? 'bg-accent text-accent-foreground border-l-4 border-l-primary'
                  : 'hover:bg-accent'
              }`}
            >
              <div className="font-medium truncate">{conv.title}</div>
              <div className="text-xs text-secondary-foreground">
                {new Date(conv.updated_at).toLocaleDateString()}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col">
        <div className="bg-primary text-primary-foreground p-4">
          <h2 className="text-xl font-semibold">AI Todo Assistant</h2>
          <p className="text-primary-foreground/80 text-sm">Ask me to manage your todos with natural language</p>
        </div>

        <div className="flex-1 overflow-y-auto p-4 bg-background">
          <div className="space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] rounded-lg p-3 ${
                    message.sender === 'user'
                      ? 'bg-primary text-primary-foreground rounded-br-none'
                      : 'bg-card text-foreground border border-border rounded-bl-none'
                  }`}
                >
                  <div className="text-sm">{message.content}</div>
                  <div
                    className={`text-xs mt-1 ${
                      message.sender === 'user' ? 'text-primary-foreground/80' : 'text-secondary-foreground'
                    }`}
                  >
                    {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </div>
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-card text-foreground border border-border rounded-lg p-3 rounded-bl-none max-w-[80%]">
                  <div className="text-sm flex items-center">
                    <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-current" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Thinking...
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        </div>

        <form onSubmit={handleSubmit} className="border-t border-border p-4 bg-card">
          <div className="flex">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Type a todo command... (e.g., 'Add buy groceries to my list')"
              className="flex-1 border border-border bg-card text-foreground rounded-l-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent"
              disabled={isLoading}
            />
            <button
              type="submit"
              disabled={isLoading || !inputValue.trim()}
              className="bg-primary text-primary-foreground px-6 py-2 rounded-r-lg hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              Send
            </button>
          </div>
          <div className="mt-2 text-xs text-secondary-foreground">
            Examples: "Add a new task: Finish report", "Show me my work-related tasks", "Mark 'buy groceries' as complete"
          </div>
        </form>
      </div>
    </div>
  );
};

export default ChatInterface;