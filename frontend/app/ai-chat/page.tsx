'use client';

import ChatInterface from './ChatInterface';

export default function AIChatPage() {
  return (
    <div className="min-h-screen bg-background text-foreground py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
        <div className="mb-12 text-center">
          <h1 className="text-4xl font-bold text-foreground mb-4">AI-Powered Todo Assistant</h1>
          <div className="h-1 w-24 bg-primary mx-auto rounded-full mb-4"></div>
          <p className="text-lg text-secondary-foreground max-w-2xl mx-auto">
            Interact with our AI assistant using natural language to manage your todos.
          </p>
        </div>
        <div className="bg-card border border-border rounded-lg p-6 shadow-sm">
          <ChatInterface />
        </div>
      </div>
    </div>
  );
}