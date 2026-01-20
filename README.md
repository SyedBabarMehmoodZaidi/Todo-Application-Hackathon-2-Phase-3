# The Evolution of Todo App — Full-Stack Web Application + AI Chatbot

This is a full-stack todo application with AI-powered natural language processing capabilities. The application features secure JWT-based authentication, multi-user support, and AI integration for todo management.

## Features

- Secure user authentication with Better Auth
- Multi-user todo management with data isolation
- AI-powered chatbot for natural language todo management
- Persistent conversation history
- Responsive web interface built with Next.js

## Tech Stack

- Frontend: Next.js 16+ (App Router)
- Backend: Python FastAPI
- Database: Neon Serverless PostgreSQL
- Authentication: Better Auth (JWT-based)
- AI Framework: OpenAI Agents SDK
- MCP Server: Official MCP SDK

## Prerequisites

- Node.js 18+
- Python 3.9+
- PostgreSQL (or use the provided Docker setup)
- OpenAI API key

## Installation

1. Clone the repository
2. Copy `.env.example` to `.env` and fill in your credentials
3. Install dependencies for both frontend and backend
4. Set up the database
5. Run the application

## Environment Variables

The following environment variables need to be configured in your `.env` file:

- `DATABASE_URL`: PostgreSQL database connection string
- `BETTER_AUTH_SECRET`: Secret key for authentication
- `BETTER_AUTH_URL`: Authentication URL
- `OPENAI_API_KEY`: OpenAI API key for AI features
- `JWT_SECRET`: Secret for JWT signing
- `JWT_EXPIRATION`: JWT expiration time in seconds

## Running the Application

Use the provided docker-compose file to run the entire application stack:

```bash
docker-compose up --build
```

Or run the frontend and backend separately:

```bash
# In backend directory
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000

# In frontend directory
npm install
npm run dev
```

## Architecture

The application follows a monorepo structure with clear separation between frontend, backend, and specs:

```
todo-app-evolution/
├── frontend/                    # Next.js application
│   ├── app/                     # App Router pages
│   │   ├── api/                 # Client-side API utilities
│   │   ├── auth/                # Authentication components
│   │   ├── todos/               # Todo management UI
│   │   └── ai-chat/             # AI chatbot interface
│   ├── components/              # Reusable UI components
│   ├── lib/                     # Shared utilities
│   └── public/                  # Static assets
├── backend/                     # FastAPI application
│   ├── app/                     # Main application code
│   │   ├── api/                 # REST API routes
│   │   ├── models/              # SQLModel definitions
│   │   ├── auth/                # JWT validation middleware
│   │   ├── database/            # Database connection and setup
│   │   └── mcp/                 # Model Context Protocol tools
│   ├── agents/                  # OpenAI Agents SDK integration
│   └── tests/                   # Backend tests
├── specs/                       # Specification files
└── README.md                    # Project documentation
```

## Security

- JWT-based authentication with Better Auth
- User data isolation with ownership validation
- Input sanitization and validation
- SQL injection prevention
- Rate limiting to prevent abuse
- Secure headers implementation
