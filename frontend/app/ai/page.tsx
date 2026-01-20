'use client';

import { useState, useEffect } from 'react';
import { authClient } from '@/lib/auth';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function AIAssistantPage() {
  const [user, setUser] = useState<{ name?: string; email?: string; username?: string } | null>(null);
  const [loading, setLoading] = useState(true);
  const [messages, setMessages] = useState([
    { id: 1, text: "Hello! I'm your AI assistant. How can I help you with your tasks today?", sender: 'ai' }
  ]);
  const [inputValue, setInputValue] = useState('');
  const router = useRouter();

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const session = await authClient.getSession();
        if (!session) {
          router.push('/login');
          return;
        }

        // Use the user data from the session
        setUser(session.user || { username: 'User', name: 'User', email: 'user@example.com' });
      } catch (error) {
        console.error('Error fetching user data:', error);
        router.push('/login');
      } finally {
        setLoading(false);
      }
    };

    fetchUserData();
  }, [router]);

  const handleSendMessage = () => {
    if (inputValue.trim() === '') return;

    // Add user message
    const newUserMessage = {
      id: messages.length + 1,
      text: inputValue,
      sender: 'user' as const
    };

    setMessages(prev => [...prev, newUserMessage]);
    setInputValue('');

    // Simulate AI response after a delay
    setTimeout(() => {
      const aiResponse = {
        id: messages.length + 2,
        text: "Thanks for your message! I'm currently in beta and learning to assist with your tasks.",
        sender: 'ai' as const
      };
      setMessages(prev => [...prev, aiResponse]);
    }, 1000);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-center items-center h-64">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-cyan-500"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <Link
            href="/todos"
            className="inline-flex items-center text-cyan-400 hover:text-cyan-300 text-sm font-medium"
          >
            <svg className="mr-2 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Dashboard
          </Link>
        </div>

        <div className="bg-gray-800 rounded-lg shadow-xl p-6 sm:p-8">
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-white">AI Assistant</h1>
            <p className="mt-1 text-gray-400">Intelligent task management assistance</p>
          </div>

          <div className="bg-gray-700 rounded-lg p-6 mb-6">
            <div className="space-y-4 max-h-96 overflow-y-auto pr-2">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                      message.sender === 'user'
                        ? 'bg-cyan-500 text-white'
                        : 'bg-gray-600 text-white'
                    }`}
                  >
                    {message.text}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex space-x-4">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyPress}
              placeholder="Ask about your tasks..."
              className="flex-1 px-4 py-2 border border-gray-600 rounded-md leading-5 bg-gray-600 placeholder-gray-400 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500"
            />
            <button
              onClick={handleSendMessage}
              disabled={inputValue.trim() === ''}
              className="px-4 py-2 bg-cyan-500 text-white rounded-md hover:bg-cyan-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Send
            </button>
          </div>

          <div className="mt-8">
            <h2 className="text-lg font-medium text-white mb-4">AI Assistant Capabilities</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-gray-700 rounded-lg p-4">
                <h3 className="font-medium text-white mb-2">Task Insights</h3>
                <p className="text-sm text-gray-300">Get insights about your task patterns and productivity</p>
              </div>
              <div className="bg-gray-700 rounded-lg p-4">
                <h3 className="font-medium text-white mb-2">Smart Suggestions</h3>
                <p className="text-sm text-gray-300">Receive smart suggestions for organizing your tasks</p>
              </div>
              <div className="bg-gray-700 rounded-lg p-4">
                <h3 className="font-medium text-white mb-2">Priority Analysis</h3>
                <p className="text-sm text-gray-300">Get help determining which tasks need attention first</p>
              </div>
              <div className="bg-gray-700 rounded-lg p-4">
                <h3 className="font-medium text-white mb-2">Time Optimization</h3>
                <p className="text-sm text-gray-300">Optimize your schedule based on your task patterns</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}