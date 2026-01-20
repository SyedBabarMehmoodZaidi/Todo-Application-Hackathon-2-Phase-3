# Research Findings: Context-Aware Floating AI Chatbot

## Decision: Next.js Global Component Integration
**Rationale**: To implement a floating chatbot that appears on all pages, we'll use a RootLayout component in Next.js App Router that includes the chatbot component. This ensures the chatbot is available across all routes without duplication.

**Alternatives considered**:
- Per-page integration (too repetitive)
- Dynamic imports (more complex to manage positioning)

## Decision: Google Gemini API Client-Side Integration
**Rationale**: Using the Gemini JavaScript SDK for client-side API calls with proper environment variable handling. The API key will be prefixed with NEXT_PUBLIC_ to make it available in the browser while maintaining security best practices.

**Alternatives considered**:
- Server-side proxy (unnecessary complexity for this feature scope)
- Third-party API gateway (adds dependencies)

**Security note**: While exposing API keys in client-side code is generally discouraged, for the Gemini free tier this is the standard approach. Additional security can be implemented through API key restrictions in the Google Cloud Console.

## Decision: Floating UI Implementation
**Rationale**: Using Tailwind CSS with fixed positioning and Framer Motion for smooth animations. The chatbot will be positioned using `fixed bottom-4 right-4` for the icon and expandable panel.

**Alternatives considered**:
- CSS modules (overkill for this simple positioning)
- Styled-components (would add unnecessary dependency)

## Decision: Context Filtering Approach
**Rationale**: Implement a content filtering function that analyzes the Gemini API response to ensure it's relevant to Todo application topics. This will be a client-side check that either passes through the response or generates a polite rejection message.

**Implementation approach**:
- Maintain a list of Todo-related keywords and concepts
- Analyze response content against these keywords
- If insufficient relevance detected, return a standardized response declining unrelated questions

## Decision: State Management Strategy
**Rationale**: Using React useState and useEffect hooks for managing chat session state. This is sufficient for the current requirements since no persistent storage is needed.

**Alternatives considered**:
- Redux/Zustand (unnecessary complexity for this scope)
- localStorage (would contradict "no user data persisted" requirement)

## Decision: Animation Library
**Rationale**: Using Framer Motion for smooth, accessible animations. It provides excellent integration with React and good accessibility support out of the box.

**Alternatives considered**:
- CSS transitions (less flexible)
- React Spring (similar capabilities but Framer Motion is more beginner-friendly)

## Decision: Accessibility Implementation
**Rationale**: Following WCAG guidelines for floating elements:
- Keyboard navigation support (Tab, Enter, Escape)
- Screen reader compatibility
- Focus management when panel opens/closes
- ARIA labels for icon buttons

## Decision: Responsive Design Approach
**Rationale**: Using Tailwind's responsive utility classes to ensure the chatbot works well on all device sizes. On mobile, the panel may take more vertical space to accommodate smaller screens.

**Breakpoints**: Using standard Tailwind breakpoints (sm, md, lg, xl) for responsive adjustments.