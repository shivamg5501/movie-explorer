"""
API routes for the Movie Explorer application.
All filtering is done on the backend (not frontend).
"""

from fastapi import APIRouter, HTTPException, Query
from typing import List, Optional
from app.models import (
    Movie, MovieDetail, Actor, ActorDetail, 
    Director, DirectorDetail, Genre, GenreDetail
)
from app.database import get_database

router = APIRouter()


# ========== MOVIE ROUTES ==========

@router.get("/movies", response_model=List[Movie], tags=["Movies"])
async def get_movies(
    genre: Optional[str] = Query(None, description="Filter by genre name"),
    director: Optional[str] = Query(None, description="Filter by director name"),
    actor: Optional[str] = Query(None, description="Filter by actor name"),
    year: Optional[int] = Query(None, description="Filter by release year")
):
    """
    Get all movies with optional filtering.
    
    Filters:
    - genre: Filter by genre name (e.g., "Action")
    - director: Filter by director name (e.g., "Christopher Nolan")
    - actor: Filter by actor name (e.g., "Leonardo DiCaprio")
    - year: Filter by release year (e.g., 2010)
    
    All filtering is done on the backend.
    """
    db = await get_database()
    
    # Start with all movies
    query = {}
    
    # Apply year filter if provided
    if year:
        query["release_year"] = year
    
    # Get movies matching basic filters
    movies = await db.movies.find(query).to_list(1000)
    
    # Apply genre filter
    if genre:
        genre_doc = await db.genres.find_one({"name": {"$regex": genre, "$options": "i"}})
        if genre_doc:
            movies = [m for m in movies if genre_doc["_id"] in m.get("genre_ids", [])]
        else:
            return []
    
    # Apply director filter
    if director:
        director_doc = await db.directors.find_one({"name": {"$regex": director, "$options": "i"}})
        if director_doc:
            movies = [m for m in movies if m.get("director_id") == director_doc["_id"]]
        else:
            return []
    
    # Apply actor filter
    if actor:
        actor_doc = await db.actors.find_one({"name": {"$regex": actor, "$options": "i"}})
        if actor_doc:
            movies = [m for m in movies if actor_doc["_id"] in m.get("actor_ids", [])]
        else:
            return []
    
    return movies


@router.get("/movies/{movie_id}", response_model=MovieDetail, tags=["Movies"])
async def get_movie_detail(movie_id: str):
    """
    Get detailed information about a specific movie.
    Includes director, actors, and genres information.
    """
    db = await get_database()
    
    # Get movie
    movie = await db.movies.find_one({"_id": movie_id})
    if not movie:
        raise HTTPException(status_code=404, detail="Movie not found")
    
    # Get director
    director = None
    if movie.get("director_id"):
        director = await db.directors.find_one({"_id": movie["director_id"]})
    
    # Get actors
    actors = []
    if movie.get("actor_ids"):
        actors = await db.actors.find({"_id": {"$in": movie["actor_ids"]}}).to_list(100)
    
    # Get genres
    genres = []
    if movie.get("genre_ids"):
        genres = await db.genres.find({"_id": {"$in": movie["genre_ids"]}}).to_list(100)
    
    # Combine all data
    movie_detail = {
        **movie,
        "director": director,
        "actors": actors,
        "genres": genres
    }
    
    return movie_detail


# ========== ACTOR ROUTES ==========

@router.get("/actors", response_model=List[Actor], tags=["Actors"])
async def get_actors(
    movie: Optional[str] = Query(None, description="Filter by movie title"),
    genre: Optional[str] = Query(None, description="Filter by genre name")
):
    """
    Get all actors with optional filtering.
    
    Filters:
    - movie: Filter actors who acted in specific movie
    - genre: Filter actors who acted in specific genre
    """
    db = await get_database()
    
    # If no filters, return all actors
    if not movie and not genre:
        actors = await db.actors.find().to_list(1000)
        return actors
    
    # Start with all actors
    actor_ids = set()
    
    # Filter by movie
    if movie:
        movie_doc = await db.movies.find_one({"title": {"$regex": movie, "$options": "i"}})
        if movie_doc:
            actor_ids.update(movie_doc.get("actor_ids", []))
        else:
            return []
    
    # Filter by genre
    if genre:
        genre_doc = await db.genres.find_one({"name": {"$regex": genre, "$options": "i"}})
        if genre_doc:
            movies = await db.movies.find({"genre_ids": genre_doc["_id"]}).to_list(1000)
            genre_actor_ids = set()
            for m in movies:
                genre_actor_ids.update(m.get("actor_ids", []))
            
            if actor_ids:
                actor_ids = actor_ids.intersection(genre_actor_ids)
            else:
                actor_ids = genre_actor_ids
        else:
            return []
    
    # Get actors by IDs
    if actor_ids:
        actors = await db.actors.find({"_id": {"$in": list(actor_ids)}}).to_list(1000)
        return actors
    
    return []


@router.get("/actors/{actor_id}", response_model=ActorDetail, tags=["Actors"])
async def get_actor_detail(actor_id: str):
    """
    Get detailed information about a specific actor.
    Includes all movies they've acted in.
    """
    db = await get_database()
    
    # Get actor
    actor = await db.actors.find_one({"_id": actor_id})
    if not actor:
        raise HTTPException(status_code=404, detail="Actor not found")
    
    # Get movies with this actor
    movies = await db.movies.find({"actor_ids": actor_id}).to_list(1000)
    
    # Combine data
    actor_detail = {
        **actor,
        "movies": movies
    }
    
    return actor_detail


# ========== DIRECTOR ROUTES ==========

@router.get("/directors", response_model=List[Director], tags=["Directors"])
async def get_directors():
    """
    Get all directors.
    """
    db = await get_database()
    directors = await db.directors.find().to_list(1000)
    return directors


@router.get("/directors/{director_id}", response_model=DirectorDetail, tags=["Directors"])
async def get_director_detail(director_id: str):
    """
    Get detailed information about a specific director.
    Includes all movies they've directed.
    """
    db = await get_database()
    
    # Get director
    director = await db.directors.find_one({"_id": director_id})
    if not director:
        raise HTTPException(status_code=404, detail="Director not found")
    
    # Get movies by this director
    movies = await db.movies.find({"director_id": director_id}).to_list(1000)
    
    # Combine data
    director_detail = {
        **director,
        "movies": movies
    }
    
    return director_detail


# ========== GENRE ROUTES ==========

@router.get("/genres", response_model=List[Genre], tags=["Genres"])
async def get_genres():
    """
    Get all genres.
    """
    db = await get_database()
    genres = await db.genres.find().to_list(1000)
    return genres


@router.get("/genres/{genre_id}", response_model=GenreDetail, tags=["Genres"])
async def get_genre_detail(genre_id: str):
    """
    Get detailed information about a specific genre.
    Includes all movies in that genre.
    """
    db = await get_database()
    
    # Get genre
    genre = await db.genres.find_one({"_id": genre_id})
    if not genre:
        raise HTTPException(status_code=404, detail="Genre not found")
    
    # Get movies in this genre
    movies = await db.movies.find({"genre_ids": genre_id}).to_list(1000)
    
    # Combine data
    genre_detail = {
        **genre,
        "movies": movies
    }
    
    return genre_detail


# ========== HEALTH CHECK ==========

@router.get("/health", tags=["System"])
async def health_check():
    """
    Health check endpoint to verify API is running.
    """
    return {
        "status": "healthy",
        "message": "Movie Explorer API is running!"
    }
