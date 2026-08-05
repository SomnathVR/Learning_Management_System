from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, declarative_base

# In a real app, this should be in an environment variable (.env)
# Using a simple default for local development.
# The user needs to ensure this database exists in their local Postgres server.
SQLALCHEMY_DATABASE_URL = "postgresql+psycopg2://postgres:12345678@localhost:5432/lms_db"
engine = create_engine(SQLALCHEMY_DATABASE_URL)

SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

Base = declarative_base()

# Dependency to get the database session
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
