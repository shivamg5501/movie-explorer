"""
Main FastAPI application entry point.
Includes CORS, OpenAPI documentation, and lifecycle management.
"""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routes import router
from app.database import connect_to_mongo, close_mongo_connection
import logging

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)

logger = logging.getLogger(__name__)

# Create FastAPI application
app = FastAPI(
    title="Movie Explorer API",
    description="""
    🎬 Movie Explorer Platform API
    
    A comprehensive API for exploring movies, actors, directors, and genres.
    
    ## Features
    
    * **Movies**: Browse and filter movies by genre, director, actor, or year
    * **Actors**: View actor profiles and their filmography
    * **Directors**: View director profiles and their films
    * **Genres**: Explore movies by genre
    
    ## Filtering
    
    All filtering is done on the backend for optimal performance.
    You can combine multiple filters for precise results.
    
    ## Sample Queries
    
    * Get action movies: `/api/movies?genre=Action`
    * Get Nolan films: `/api/movies?director=Christopher Nolan`
    * Get 2010 movies: `/api/movies?year=2010`
    * Combine filters: `/api/movies?genre=Action&year=2010`
    """,
    version="1.0.0",
    contact={
        "name": "Movie Explorer Team",
        "email": "support@movieexplorer.com",
    },
    license_info={
        "name": "MIT",
    },
)

# Configure CORS - Allow frontend to access backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:5173"],  # Frontend URLs
    allow_credentials=True,
    allow_methods=["*"],  # Allow all HTTP methods
    allow_headers=["*"],  # Allow all headers
)


@app.on_event("startup")
async def startup_event():
    """
    Run on application startup.
    Establishes database connection and initializes data.
    """
    logger.info("🚀 Starting Movie Explorer API...")
    await connect_to_mongo()
    logger.info("✅ Application started successfully!")


@app.on_event("shutdown")
async def shutdown_event():
    """
    Run on application shutdown.
    Closes database connections gracefully.
    """
    logger.info("🛑 Shutting down Movie Explorer API...")
    await close_mongo_connection()
    logger.info("✅ Application shutdown complete!")


# Include API routes with prefix
app.include_router(router, prefix="/api")


@app.get("/", tags=["Root"])
async def root():
    """
    Root endpoint - Welcome message with API information.
    """
    return {
        "message": "🎬 Welcome to Movie Explorer API!",
        "docs": "/docs",
        "redoc": "/redoc",
        "version": "1.0.0",
        "status": "running"
    }


@app.get("/ping", tags=["System"])
async def ping():
    """
    Simple ping endpoint to check if API is responsive.
    """
    return {"ping": "pong"}


# Exception handlers for better error messages
from fastapi import Request
from fastapi.responses import JSONResponse


@app.exception_handler(Exception)
async def global_exception_handler(request: Request, exc: Exception):
    """
    Global exception handler for unhandled errors.
    """
    logger.error(f"Unhandled exception: {exc}", exc_info=True)
    return JSONResponse(
        status_code=500,
        content={
            "detail": "An internal server error occurred",
            "message": str(exc)
        }
    )


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(
        "app.main:app",
        host="0.0.0.0",
        port=8000,
        reload=True,
        log_level="info"
    )
