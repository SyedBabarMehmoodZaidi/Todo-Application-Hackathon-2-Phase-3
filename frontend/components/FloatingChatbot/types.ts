// types.ts - TypeScript interfaces for the Floating Chatbot component

export type ChatMessage = {
  id: string;
  sender: 'user' | 'bot';
  content: string;
  timestamp: Date;
  status?: 'sending' | 'sent' | 'received' | 'error';
};

export type ChatSession = {
  sessionId: string;
  isActive: boolean;
  messages: ChatMessage[];
  createdAt: Date;
  lastInteraction: Date;
  isContextRestricted: boolean;
};

export type AIResponse = {
  originalResponse: string;
  processedContent: string;
  isRelevant: boolean;
  confidenceScore: number;
  filteredAt: Date;
};