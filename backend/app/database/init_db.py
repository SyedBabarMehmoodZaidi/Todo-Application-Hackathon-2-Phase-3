from sqlmodel import SQLModel
from app.database import engine

def create_db_and_tables():
    """
    Creates database tables based on SQLModel definitions.
    This function should be called on application startup.
    """
    SQLModel.metadata.create_all(engine)