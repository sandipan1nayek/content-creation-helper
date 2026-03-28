from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from database import engine, Base

# IMPORT TOOL ROUTERS HERE (Commented out until we build it)
# from tools.youtube.router import router as youtube_router

# Initialize the database tables
# This command automatically creates 'dashboard.db' and any tables defined in our models.
Base.metadata.create_all(bind=engine)

# Initialize the FastAPI application
app = FastAPI(title="AI Multi-Tool Dashboard API")

# Configure CORS (Cross-Origin Resource Sharing)
# Since the frontend runs on a local server (e.g., port 8000) and the backend 
# runs on another (e.g., port 8080), we must explicitly allow them to communicate.
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allows all local origins for development
    allow_credentials=True,
    allow_methods=["*"],  # Allows all HTTP methods (GET, POST, etc.)
    allow_headers=["*"],  # Allows all headers
)

# Health check endpoint
@app.get("/")
def read_root():
    return {"status": "Backend core is running. Ready for tools."}

# MOUNT TOOL ROUTERS HERE (Commented out until we build it)
# app.include_router(youtube_router, prefix="/api/youtube", tags=["YouTube Trend Finder"])