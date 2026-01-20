# Implementation Plan: Context-Aware Floating AI Chatbot for Todo Application

**Feature**: Context-Aware Floating AI Chatbot for Todo Application
**Branch**: 1-chatbot
**Created**: 2026-01-20
**Status**: Draft

## Technical Context

### Architecture Overview
- **Frontend Framework**: Next.js (App Router)
- **Styling**: Tailwind CSS
- **AI Provider**: Google Gemini (free tier)
- **Component Type**: Reusable floating chatbot UI component
- **State Management**: Client-side React state
- **API Integration**: Direct client-side calls to Gemini API with proper security measures

### System Boundaries
- **In Scope**:
  - Floating chatbot UI component with toggle functionality
  - Integration with Google Gemini API
  - Context-aware responses limited to Todo application topics
  - Responsive design for mobile/desktop
  - Secure API key handling via environment variables
- **Out of Scope**:
  - Backend AI agents
  - Persistent conversation storage
  - Task modification via chatbot
  - User authentication for chatbot (separate from main app)

### Known Unknowns
- Specific file structure of the existing Todo application
- Exact Gemini API configuration and endpoint details
- Current layout constraints that might affect bottom-right positioning

## Constitution Check

### Compliance Verification
- ✅ **Spec-first development**: Following the written specification from `specs/1-chatbot/spec.md`
- ✅ **Zero manual coding**: This plan will guide Claude Code to implement the feature
- ✅ **Agentic workflow discipline**: Following Specs → Plans → Tasks → Implementation sequence
- ✅ **Deterministic & reproducible outputs**: Plan is based on clear, written requirements
- ✅ **Security by design**: Proper environment variable handling for API keys
- ✅ **Architecture Standards**: Using Next.js App Router and Tailwind CSS as specified

### Potential Violations
None identified. All planned approaches comply with the constitution.

## Gates

### Prerequisites
- [x] Feature specification exists and is understood
- [x] Constitution principles verified
- [x] Technical constraints identified
- [ ] Research phase completed (addresses all unknowns)

### Success Criteria
- [ ] Implementation plan addresses all functional requirements (FR-001 through FR-012)
- [ ] Architecture supports all user scenarios (P1-P3)
- [ ] Security requirements met (API key handling)
- [ ] Responsive design requirements satisfied
- [ ] All acceptance scenarios covered

## Phase 0: Research & Discovery

### Research Tasks
1. **Next.js App Router Integration Patterns**
   - How to integrate floating components across multiple pages
   - Best practices for global UI components in Next.js

2. **Google Gemini API Integration**
   - Client-side usage patterns and security considerations
   - Free tier limitations and requirements
   - Response filtering techniques for context-aware responses

3. **Floating UI Component Patterns**
   - Tailwind CSS classes for fixed positioning
   - Animation libraries compatible with Next.js
   - Accessibility considerations for floating elements

4. **Environment Variable Handling in Next.js**
   - Client-side environment variable access patterns
   - Security best practices for API keys

### Expected Deliverables
- `research.md`: Comprehensive research findings with technical decisions
- Resolution of all "Known Unknowns" from Technical Context

## Phase 1: Design & Architecture

### Architecture Sketch

```
┌─────────────────────────────────────────┐
│           Main Application              │
│                                         │
│  ┌─────────────────────────────────┐    │
│  │         Todo Content            │    │
│  │                                 │    │
│  │                                 │    │
│  │                                 │    │
│  └─────────────────────────────────┘    │
│                                         │
│                                         │
└─────────────────────────────────────────┘
                      ┌─────────────────┐
                      │  ChatBot Icon   │ ← Toggle Button
                      └─────────────────┘
                            │
                            ▼
                ┌─────────────────────────┐
                │    Chat Panel (Fixed)   │
                │                         │
                │  ┌───────────────────┐  │
                │  │   Message History │  │
                │  └───────────────────┘  │
                │  ┌───────────────────┐  │
                │  │    Input Field    │  │
                │  └───────────────────┘  │
                │  ┌───────────────────┐  │
                │  │     Send Button   │  │
                │  └───────────────────┘  │
                └─────────────────────────┘
                           │
                           ▼
                Gemini API Service Layer
                           │
                           ▼
                Context Filtering Layer
                           │
                           ▼
                Response Processing Layer
```

### Data Models
Based on Key Entities from spec:
- **ChatMessage**: `{id, sender: 'user'|'bot', content: string, timestamp: Date}`
- **ChatSession**: `{messages: ChatMessage[], isActive: boolean, lastInteraction: Date}`
- **AIResponse**: `{originalResponse: string, isRelevant: boolean, processedContent: string}`

### API Contracts
- **Client → Gemini API**: POST request with user query and API key
- **Gemini API → Client**: Response with AI-generated text
- **Context Filter**: Process response to ensure Todo-app relevance

### Component Structure
```
components/
├── FloatingChatbot/
│   ├── ChatIcon.tsx          # Floating robot icon with animation
│   ├── ChatPanel.tsx         # Main chat interface
│   ├── MessageHistory.tsx    # Display conversation history
│   ├── MessageInput.tsx      # Input field with send button
│   ├── GeminiService.ts      # API integration layer
│   ├── ContextFilter.ts      # Logic to restrict responses to Todo context
│   └── FloatingChatbot.tsx   # Main wrapper component
```

## Phase 2: Implementation Strategy

### Development Approach
1. **Foundation Layer**: Create the basic floating UI structure
2. **Integration Layer**: Connect to Gemini API with proper error handling
3. **Logic Layer**: Implement context filtering and response processing
4. **Polish Layer**: Add animations, accessibility, and responsive design

### Technology Stack
- **Framework**: Next.js 14+ with App Router
- **Styling**: Tailwind CSS
- **State Management**: React useState/useReducer
- **API Client**: fetch API or axios
- **Animations**: Framer Motion or CSS transitions
- **Icons**: Lucide React or Heroicons

### Security Considerations
- API key accessed only through NEXT_PUBLIC_* environment variables
- Client-side API calls with proper CORS configuration
- Input sanitization for user queries
- Response validation from Gemini API

### Testing Strategy
- Unit tests for context filtering logic
- Integration tests for API calls
- UI tests for component interactions
- Accessibility tests for keyboard navigation
- Responsive design tests across device sizes

## Phase 3: Deployment & Validation

### Validation Checklist
- [ ] Chatbot icon visible in bottom-right corner on all pages
- [ ] Toggle functionality works smoothly with animations
- [ ] Questions about Todo features receive relevant responses
- [ ] Unrelated questions are politely declined
- [ ] API key is loaded from environment variables (not hardcoded)
- [ ] Mobile responsiveness verified
- [ ] Error handling works when API is unavailable
- [ ] No interference with main application functionality

### Success Metrics
- All functional requirements (FR-001 through FR-012) implemented
- All user scenarios (P1-P3) functional
- All acceptance scenarios from spec validated
- Performance: <300ms for panel open/close animations
- Security: No hardcoded API keys in source code