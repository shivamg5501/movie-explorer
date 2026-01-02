"""
Pydantic models for request/response validation.
These models define the structure of our data.
"""

from pydantic import BaseModel, Field
from typing import List, Optional


class Genre(BaseModel):
    """Genre model representing a movie genre."""
    id: str = Field(..., alias="_id")
    name: str
    description: str
    
    class Config:
        populate_by_name = True
        json_schema_extra = {
            "example": {
                "_id": "1",
                "name": "Action",
                "description": "High-energy films"
            }
        }


class Director(BaseModel):
    """Director model with biography."""
    id: str = Field(..., alias="_id")
    name: str
    birth_year: int
    nationality: str
    biography: str
    
    class Config:
        populate_by_name = True
        json_schema_extra = {
            "example": {
                "_id": "1",
                "name": "Christopher Nolan",
                "birth_year": 1970,
                "nationality": "British-American",
                "biography": "Known for complex narratives"
            }
        }


class Actor(BaseModel):
    """Actor model with biography."""
    id: str = Field(..., alias="_id")
    name: str
    birth_year: int
    nationality: str
    biography: str
    
    class Config:
        populate_by_name = True
        json_schema_extra = {
            "example": {
                "_id": "1",
                "name": "Leonardo DiCaprio",
                "birth_year": 1974,
                "nationality": "American",
                "biography": "Academy Award-winning actor"
            }
        }


class Review(BaseModel):
    """Review model for movie reviews."""
    user: str
    rating: int = Field(..., ge=1, le=10)
    comment: str


class Movie(BaseModel):
    """Movie model with all relationships."""
    id: str = Field(..., alias="_id")
    title: str
    release_year: int
    director_id: str
    actor_ids: List[str]
    genre_ids: List[str]
    duration: int  # in minutes
    rating: float = Field(..., ge=0, le=10)
    description: str
    poster_url: Optional[str] = None
    reviews: List[Review] = []
    
    class Config:
        populate_by_name = True
        json_schema_extra = {
            "example": {
                "_id": "1",
                "title": "Inception",
                "release_year": 2010,
                "director_id": "1",
                "actor_ids": ["1", "2"],
                "genre_ids": ["1", "4"],
                "duration": 148,
                "rating": 8.8,
                "description": "A mind-bending thriller",
                "poster_url": "https://example.com/poster.jpg",
                "reviews": []
            }
        }


class MovieDetail(Movie):
    """Extended movie model with populated relationships."""
    director: Optional[Director] = None
    actors: List[Actor] = []
    genres: List[Genre] = []


class ActorDetail(Actor):
    """Extended actor model with movies they've acted in."""
    movies: List[Movie] = []


class DirectorDetail(Director):
    """Extended director model with their movies."""
    movies: List[Movie] = []


class GenreDetail(Genre):
    """Extended genre model with movies in that genre."""
    movies: List[Movie] = []


# Request models for filtering
class MovieFilter(BaseModel):
    """Filter parameters for movie search."""
    genre: Optional[str] = None
    director: Optional[str] = None
    actor: Optional[str] = None
    year: Optional[int] = None
    
    class Config:
        json_schema_extra = {
            "example": {
                "genre": "Action",
                "year": 2010
            }
        }
