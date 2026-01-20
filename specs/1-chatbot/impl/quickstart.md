# Quickstart Guide: Floating AI Chatbot Integration

## Prerequisites
- Next.js 14+ with App Router
- Tailwind CSS configured
- Node.js 18+ environment
- Google Gemini API key

## Setup Steps

### 1. Environment Variables
Add to your `.env.local`:
```env
NEXT_PUBLIC_GEMINI_API_KEY=your_gemini_api_key_here
```

### 2. Install Dependencies
```bash
npm install @google/generative-ai framer-motion lucide-react
# or
yarn add @google/generative-ai framer-motion lucide-react
```

### 3. Component Integration
Add the FloatingChatbot component to your RootLayout:

```jsx
// app/layout.js
import FloatingChatbot from '@/components/FloatingChatbot';

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
        <FloatingChatbot />
      </body>
    </html>
  );
}
```

### 4. Key Components Structure
```
components/
└── FloatingChatbot/
    ├── FloatingChatbot.jsx     // Main wrapper component
    ├── ChatIcon.jsx           // Fixed-position robot icon
    ├── ChatPanel.jsx          // Expandable chat interface
    ├── MessageHistory.jsx     // Scrollable message container
    ├── MessageInput.jsx       // Input field with send button
    ├── gemini-service.js      // API integration layer
    └── context-filter.js      // Todo-topic restriction logic
```

### 5. Configuration
The chatbot is configured via props and environment variables:
- API key is read from NEXT_PUBLIC_GEMINI_API_KEY
- Context restriction is enabled by default
- Animation duration and easing are configurable

## Running the Application
1. Start your Next.js development server: `npm run dev`
2. Visit any page in your application
3. Look for the robot icon in the bottom-right corner
4. Click the icon to open the chat panel
5. Ask questions about Todo application features