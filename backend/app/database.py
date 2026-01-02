"""
Database connection and configuration module.
Handles MongoDB connection using Motor (async driver).
"""

from motor.motor_asyncio import AsyncIOMotorClient
from pymongo.errors import ConnectionFailure
import os
import logging

logger = logging.getLogger(__name__)

# MongoDB connection settings
MONGODB_URL = os.getenv("MONGODB_URL", "mongodb://localhost:27017/movie_db")
DATABASE_NAME = "movie_db"

# Global database client
client = None
database = None


async def connect_to_mongo():
    """
    Establish connection to MongoDB.
    Called on application startup.
    """
    global client, database
    try:
        client = AsyncIOMotorClient(MONGODB_URL)
        database = client[DATABASE_NAME]
        
        # Test the connection
        await client.admin.command('ping')
        logger.info("✅ Successfully connected to MongoDB!")
        
        # Initialize sample data if database is empty
        await initialize_sample_data()
        
    except ConnectionFailure as e:
        logger.error(f"❌ Failed to connect to MongoDB: {e}")
        raise


async def close_mongo_connection():
    """
    Close MongoDB connection.
    Called on application shutdown.
    """
    global client
    if client:
        client.close()
        logger.info("✅ MongoDB connection closed")


async def get_database():
    """
    Get database instance.
    Used as dependency in API routes.
    """
    return database


async def initialize_sample_data():
    """
    Initialize the database with sample movie data.
    Only runs if collections are empty.
    """
    global database
    
    # Check if data already exists
    movies_count = await database.movies.count_documents({})
    if movies_count > 0:
        logger.info("📚 Sample data already exists")
        return
    
    logger.info("📝 Initializing sample data...")
    
    # Sample Genres
    genres = [
        {"_id": "1", "name": "Action", "description": "High-energy films with physical stunts and chases"},
        {"_id": "2", "name": "Drama", "description": "Serious, plot-driven films"},
        {"_id": "3", "name": "Comedy", "description": "Films designed to make audiences laugh"},
        {"_id": "4", "name": "Sci-Fi", "description": "Science fiction and futuristic themes"},
        {"_id": "5", "name": "Thriller", "description": "Suspenseful and exciting films"},
    ]
    await database.genres.insert_many(genres)
    
    # Sample Directors
    directors = [
        {
            "_id": "1",
            "name": "Christopher Nolan",
            "birth_year": 1970,
            "nationality": "British-American",
            "biography": "Known for complex narratives and visual storytelling"
        },
        {
            "_id": "2",
            "name": "Quentin Tarantino",
            "birth_year": 1963,
            "nationality": "American",
            "biography": "Famous for nonlinear storylines and stylized violence"
        },
        {
            "_id": "3",
            "name": "Steven Spielberg",
            "birth_year": 1946,
            "nationality": "American",
            "biography": "One of the most influential filmmakers in history"
        },
    ]
    await database.directors.insert_many(directors)
    
    # Sample Actors
    actors = [
        {
            "_id": "1",
            "name": "Leonardo DiCaprio",
            "birth_year": 1974,
            "nationality": "American",
            "biography": "Academy Award-winning actor known for diverse roles"
        },
        {
            "_id": "2",
            "name": "Margot Robbie",
            "birth_year": 1990,
            "nationality": "Australian",
            "biography": "Acclaimed actress and producer"
        },
        {
            "_id": "3",
            "name": "Tom Hanks",
            "birth_year": 1956,
            "nationality": "American",
            "biography": "Beloved actor known for versatility and charm"
        },
        {
            "_id": "4",
            "name": "Samuel L. Jackson",
            "birth_year": 1948,
            "nationality": "American",
            "biography": "Prolific actor with over 150 film credits"
        },
    ]
    await database.actors.insert_many(actors)
    
    # Sample Movies
    movies = [
        {
            "_id": "1",
            "title": "Inception",
            "release_year": 2010,
            "director_id": "1",
            "actor_ids": ["1"],
            "genre_ids": ["1", "4", "5"],
            "duration": 148,
            "rating": 8.8,
            "description": "A thief who steals corporate secrets through dream-sharing technology is given the inverse task of planting an idea.",
            "poster_url": "https://via.placeholder.com/300x450?text=Inception",
            "reviews": [
                {"user": "FilmFan123", "rating": 9, "comment": "Mind-bending masterpiece!"},
                {"user": "MovieBuff", "rating": 8, "comment": "Complex but rewarding"},
            ]
        },
        {
            "_id": "2",
            "title": "The Dark Knight",
            "release_year": 2008,
            "director_id": "1",
            "actor_ids": ["1"],
            "genre_ids": ["1", "5"],
            "duration": 152,
            "rating": 9.0,
            "description": "Batman faces the Joker, a criminal mastermind who wants to plunge Gotham into chaos.",
            "poster_url": "https://via.placeholder.com/300x450?text=The+Dark+Knight",
            "reviews": [
                {"user": "ComicReader", "rating": 10, "comment": "Best superhero movie ever!"},
            ]
        },
        {
            "_id": "3",
            "title": "Pulp Fiction",
            "release_year": 1994,
            "director_id": "2",
            "actor_ids": ["4"],
            "genre_ids": ["2", "5"],
            "duration": 154,
            "rating": 8.9,
            "description": "The lives of two mob hitmen, a boxer, and a pair of diner bandits intertwine in four tales of violence.",
            "poster_url": "https://via.placeholder.com/300x450?text=Pulp+Fiction",
            "reviews": [
                {"user": "CinemaLover", "rating": 9, "comment": "Iconic and unforgettable"},
            ]
        },
        {
            "_id": "4",
            "title": "Forrest Gump",
            "release_year": 1994,
            "director_id": "3",
            "actor_ids": ["3"],
            "genre_ids": ["2", "3"],
            "duration": 142,
            "rating": 8.8,
            "description": "The story of a man with low IQ who accomplishes great things and influences many historical events.",
            "poster_url": "https://via.placeholder.com/300x450?text=Forrest+Gump",
            "reviews": [
                {"user": "HeartWarmer", "rating": 10, "comment": "Beautiful and touching"},
            ]
        },
        {
            "_id": "5",
            "title": "Once Upon a Time in Hollywood",
            "release_year": 2019,
            "director_id": "2",
            "actor_ids": ["1"],
            "genre_ids": ["2", "3"],
            "duration": 161,
            "rating": 7.6,
            "description": "A faded TV actor and his stunt double strive to achieve fame in Hollywood during the final years of the Golden Age.",
            "poster_url": "https://via.placeholder.com/300x450?text=Once+Upon+Hollywood",
            "reviews": [
                {"user": "HistoryBuff", "rating": 8, "comment": "Great period piece"},
            ]
        },
    ]
    await database.movies.insert_many(movies)
    
    logger.info("✅ Sample data initialized successfully!")
