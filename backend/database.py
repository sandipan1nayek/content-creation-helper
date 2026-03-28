from sqlalchemy import create_engine
from sqlalchemy.orm import declarative_base, sessionmaker

# 1. Define the SQLite database file location
SQLALCHEMY_DATABASE_URL = "sqlite:///./dashboard.db"

# 2. Create the SQLAlchemy engine
# 'check_same_thread': False is specifically required for SQLite in FastAPI
# because FastAPI can handle requests from multiple threads.
engine = create_engine(
    SQLALCHEMY_DATABASE_URL, connect_args={"check_same_thread": False}
)

# 3. Create a session factory
# This will be used to generate temporary database sessions for each API request.
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

# 4. Base class for our models
# All isolated tool models (like the YouTube models) will inherit from this Base.
Base = declarative_base()

# 5. Dependency function
# This yields a database session for a route, and safely closes it when done.
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()