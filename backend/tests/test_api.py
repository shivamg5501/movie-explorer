"""
Unit tests for the Movie Explorer API.
Tests API endpoints and data validation.
"""

import pytest
from httpx import AsyncClient
from app.main import app


@pytest.mark.asyncio
async def test_root_endpoint():
    """Test the root endpoint returns welcome message."""
    async with AsyncClient(app=app, base_url="http://test") as client:
        response = await client.get("/")
        assert response.status_code == 200
        data = response.json()
        assert "message" in data
        assert "Movie Explorer" in data["message"]


@pytest.mark.asyncio
async def test_ping_endpoint():
    """Test the ping endpoint for health check."""
    async with AsyncClient(app=app, base_url="http://test") as client:
        response = await client.get("/ping")
        assert response.status_code == 200
        assert response.json() == {"ping": "pong"}


@pytest.mark.asyncio
async def test_health_check():
    """Test the health check endpoint."""
    async with AsyncClient(app=app, base_url="http://test") as client:
        response = await client.get("/api/health")
        assert response.status_code == 200
        data = response.json()
        assert data["status"] == "healthy"


@pytest.mark.asyncio
async def test_get_movies():
    """Test getting all movies."""
    async with AsyncClient(app=app, base_url="http://test") as client:
        response = await client.get("/api/movies")
        assert response.status_code == 200
        movies = response.json()
        assert isinstance(movies, list)


@pytest.mark.asyncio
async def test_get_movies_filter_by_year():
    """Test filtering movies by year."""
    async with AsyncClient(app=app, base_url="http://test") as client:
        response = await client.get("/api/movies?year=2010")
        assert response.status_code == 200
        movies = response.json()
        assert isinstance(movies, list)
        # All movies should be from 2010
        for movie in movies:
            assert movie["release_year"] == 2010


@pytest.mark.asyncio
async def test_get_movies_filter_by_genre():
    """Test filtering movies by genre."""
    async with AsyncClient(app=app, base_url="http://test") as client:
        response = await client.get("/api/movies?genre=Action")
        assert response.status_code == 200
        movies = response.json()
        assert isinstance(movies, list)


@pytest.mark.asyncio
async def test_get_movie_detail():
    """Test getting detailed movie information."""
    async with AsyncClient(app=app, base_url="http://test") as client:
        # First get a movie
        response = await client.get("/api/movies")
        movies = response.json()
        
        if movies:
            movie_id = movies[0]["_id"]
            # Get movie detail
            response = await client.get(f"/api/movies/{movie_id}")
            assert response.status_code == 200
            movie = response.json()
            assert "_id" in movie
            assert "title" in movie
            assert "director" in movie
            assert "actors" in movie
            assert "genres" in movie


@pytest.mark.asyncio
async def test_get_movie_not_found():
    """Test getting non-existent movie returns 404."""
    async with AsyncClient(app=app, base_url="http://test") as client:
        response = await client.get("/api/movies/nonexistent")
        assert response.status_code == 404


@pytest.mark.asyncio
async def test_get_actors():
    """Test getting all actors."""
    async with AsyncClient(app=app, base_url="http://test") as client:
        response = await client.get("/api/actors")
        assert response.status_code == 200
        actors = response.json()
        assert isinstance(actors, list)


@pytest.mark.asyncio
async def test_get_actor_detail():
    """Test getting detailed actor information."""
    async with AsyncClient(app=app, base_url="http://test") as client:
        # First get an actor
        response = await client.get("/api/actors")
        actors = response.json()
        
        if actors:
            actor_id = actors[0]["_id"]
            # Get actor detail
            response = await client.get(f"/api/actors/{actor_id}")
            assert response.status_code == 200
            actor = response.json()
            assert "_id" in actor
            assert "name" in actor
            assert "movies" in actor


@pytest.mark.asyncio
async def test_get_directors():
    """Test getting all directors."""
    async with AsyncClient(app=app, base_url="http://test") as client:
        response = await client.get("/api/directors")
        assert response.status_code == 200
        directors = response.json()
        assert isinstance(directors, list)


@pytest.mark.asyncio
async def test_get_director_detail():
    """Test getting detailed director information."""
    async with AsyncClient(app=app, base_url="http://test") as client:
        # First get a director
        response = await client.get("/api/directors")
        directors = response.json()
        
        if directors:
            director_id = directors[0]["_id"]
            # Get director detail
            response = await client.get(f"/api/directors/{director_id}")
            assert response.status_code == 200
            director = response.json()
            assert "_id" in director
            assert "name" in director
            assert "movies" in director


@pytest.mark.asyncio
async def test_get_genres():
    """Test getting all genres."""
    async with AsyncClient(app=app, base_url="http://test") as client:
        response = await client.get("/api/genres")
        assert response.status_code == 200
        genres = response.json()
        assert isinstance(genres, list)


@pytest.mark.asyncio
async def test_get_genre_detail():
    """Test getting detailed genre information."""
    async with AsyncClient(app=app, base_url="http://test") as client:
        # First get a genre
        response = await client.get("/api/genres")
        genres = response.json()
        
        if genres:
            genre_id = genres[0]["_id"]
            # Get genre detail
            response = await client.get(f"/api/genres/{genre_id}")
            assert response.status_code == 200
            genre = response.json()
            assert "_id" in genre
            assert "name" in genre
            assert "movies" in genre


@pytest.mark.asyncio
async def test_combined_filters():
    """Test combining multiple filters."""
    async with AsyncClient(app=app, base_url="http://test") as client:
        response = await client.get("/api/movies?genre=Action&year=2010")
        assert response.status_code == 200
        movies = response.json()
        assert isinstance(movies, list)
