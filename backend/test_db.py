import sys
from sqlalchemy import create_engine
from sqlalchemy.exc import OperationalError

SQLALCHEMY_DATABASE_URL = "postgresql://postgres:postgres@localhost/lms_db"

engine = create_engine(SQLALCHEMY_DATABASE_URL)

try:
    with engine.connect() as connection:
        print("DATABASE_SUCCESS")
except OperationalError as e:
    print(f"DATABASE_ERROR: {e}")
except Exception as e:
    print(f"UNKNOWN_ERROR: {e}")
