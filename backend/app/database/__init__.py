from sqlmodel import create_engine, Session
from app.config import settings

# Create the database engine
engine = create_engine(settings.database_url)

def get_session():
    with Session(engine) as session:
        yield session