// FloatingChatbot.test.tsx - UI tests for component interactions
import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import FloatingChatbot from './FloatingChatbot';

// Mock the dependencies
jest.mock('./gemini-service', () => ({
  sendQuestionToGemini: jest.fn().mockResolvedValue("Mock AI response"),
  isApiKeyConfigured: jest.fn().mockReturnValue(true),
}));

jest.mock('./context-filter', () => ({
  filterResponse: jest.fn().mockImplementation((response) => ({
    originalResponse: response,
    processedContent: response,
    isRelevant: true,
    confidenceScore: 0.9,
    filteredAt: new Date()
  })),
  isQuestionOnTopic: jest.fn().mockReturnValue(true),
}));

describe('FloatingChatbot', () => {
  beforeEach(() => {
    // Clear all mocks before each test
    jest.clearAllMocks();
  });

  test('renders chat icon initially', () => {
    render(<FloatingChatbot />);

    // Check that the chat icon is rendered
    const chatIcon = screen.getByLabelText(/Open chat/i);
    expect(chatIcon).toBeInTheDocument();
  });

  test('toggles chat panel when icon is clicked', () => {
    render(<FloatingChatbot />);

    const chatIcon = screen.getByLabelText(/Open chat/i);
    fireEvent.click(chatIcon);

    // Check that the chat panel appears
    expect(screen.getByLabelText(/Close chat panel/i)).toBeInTheDocument();

    // Click the icon again to close
    fireEvent.click(chatIcon);

    // The close button should no longer be in the document
    expect(screen.queryByLabelText(/Close chat panel/i)).not.toBeInTheDocument();
  });

  test('allows user to send a message', async () => {
    render(<FloatingChatbot />);

    // Open the chat panel
    const chatIcon = screen.getByLabelText(/Open chat/i);
    fireEvent.click(chatIcon);

    // Find the input field and submit button
    const inputField = screen.getByLabelText(/Type your message/i);
    const submitButton = screen.getByLabelText(/Send message/i);

    // Type a message
    fireEvent.change(inputField, { target: { value: 'Test message' } });

    // Submit the message
    fireEvent.click(submitButton);

    // Wait for the message to appear in the chat history
    await waitFor(() => {
      expect(screen.getByText(/Test message/i)).toBeInTheDocument();
    });
  });

  test('shows error message when API call fails', async () => {
    // Mock the API to reject
    const { sendQuestionToGemini } = require('./gemini-service');
    sendQuestionToGemini.mockRejectedValue(new Error('API Error'));

    render(<FloatingChatbot />);

    // Open the chat panel
    const chatIcon = screen.getByLabelText(/Open chat/i);
    fireEvent.click(chatIcon);

    // Find the input field and submit button
    const inputField = screen.getByLabelText(/Type your message/i);
    const submitButton = screen.getByLabelText(/Send message/i);

    // Type a message
    fireEvent.change(inputField, { target: { value: 'Test message' } });

    // Submit the message
    fireEvent.click(submitButton);

    // Wait for the error message to appear
    await waitFor(() => {
      expect(screen.getByText(/encountered an error processing your request/i)).toBeInTheDocument();
    });
  });
});