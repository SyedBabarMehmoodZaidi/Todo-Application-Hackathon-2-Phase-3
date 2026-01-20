from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api import todos, auth, ai_chat, conversations
from app.database import engine
from app.database.init_db import create_db_and_tables
from app.models import user, todo, conversation, message  # Import models to create tables
import asyncio
import threading

app = FastAPI(
    title="Todo App API",
    description="API for the Todo App with AI integration",
    version="1.0.0"
)

# Create tables in a separate thread to avoid blocking startup
def init_db():
    create_db_and_tables()

# Start database initialization in the background
threading.Thread(target=init_db, daemon=True).start()

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, replace with specific origins
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include API routers
app.include_router(auth.router, prefix="/api/v1/auth", tags=["authentication"])
app.include_router(todos.router, prefix="/api/v1/todos", tags=["todos"])
app.include_router(ai_chat.router, prefix="/api/v1/ai", tags=["ai"])
app.include_router(conversations.router, prefix="/api/v1/conversations", tags=["conversations"])

@app.get("/")
def read_root():
    return {"message": "Welcome to the Todo App API"}

@app.get("/health")
def health_check():
    return {"status": "healthy"}