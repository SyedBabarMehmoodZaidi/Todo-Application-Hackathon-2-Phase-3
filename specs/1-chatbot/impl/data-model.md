# Data Model: Floating AI Chatbot

## ChatMessage Entity
- **id**: string (unique identifier for the message)
- **sender**: 'user' | 'bot' (indicates the message origin)
- **content**: string (the actual message text)
- **timestamp**: Date (when the message was created)
- **status**: 'sending' | 'sent' | 'received' | 'error' (delivery status for user messages)

## ChatSession Entity
- **sessionId**: string (unique identifier for the session)
- **isActive**: boolean (whether the chat panel is currently open)
- **messages**: ChatMessage[] (ordered array of messages in the conversation)
- **createdAt**: Date (when the session started)
- **lastInteraction**: Date (timestamp of last message)
- **isContextRestricted**: boolean (whether responses should be limited to Todo topics)

## AIResponse Entity
- **originalResponse**: string (raw response from Gemini API)
- **processedContent**: string (content after context filtering)
- **isRelevant**: boolean (whether the response relates to Todo application)
- **confidenceScore**: number (0-1 confidence that response is relevant)
- **filteredAt**: Date (when the filtering was applied)

## Component State Interfaces

### ChatIcon Props
- **isOpen**: boolean (whether the chat panel is currently open)
- **onClick**: () => void (handler for icon click)
- **hasUnreadMessages**: boolean (visual indicator for unread messages)

### ChatPanel Props
- **isOpen**: boolean (whether the panel should be visible)
- **onClose**: () => void (handler for closing the panel)
- **messages**: ChatMessage[] (messages to display in history)
- **onSendMessage**: (content: string) => void (handler for sending new messages)
- **isLoading**: boolean (whether an AI response is pending)

### MessageHistory Props
- **messages**: ChatMessage[] (messages to render)
- **scrollToBottom**: boolean (whether to auto-scroll to newest messages)

### MessageInput Props
- **onSubmit**: (content: string) => void (handler for submitting user input)
- **disabled**: boolean (whether input is disabled during API calls)
- **placeholder**: string (input field placeholder text)

## Validation Rules

### ChatMessage Validation
- **content**: Required, 1-2000 characters
- **sender**: Must be 'user' or 'bot'
- **timestamp**: Must be a valid Date object

### Session Validation
- **messages**: Array length must be 0-100 (prevent memory issues)
- **isActive**: Boolean value only
- **createdAt**: Must be a valid Date object

### AIResponse Validation
- **originalResponse**: Required string
- **isRelevant**: Boolean value only
- **confidenceScore**: Number between 0 and 1