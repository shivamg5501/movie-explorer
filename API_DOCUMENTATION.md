# 📖 API Documentation

Complete reference for the Movie Explorer API.

## Base URL
```
http://localhost:8000
```

## Interactive Documentation
- **Swagger UI**: http://localhost:8000/docs
- **ReDoc**: http://localhost:8000/redoc

---

## Endpoints Overview

### Movies
- `GET /api/movies` - Get all movies with optional filters
- `GET /api/movies/{id}` - Get detailed movie information

### Actors
- `GET /api/actors` - Get all actors with optional filters
- `GET /api/actors/{id}` - Get detailed actor information

### Directors
- `GET /api/directors` - Get all directors
- `GET /api/directors/{id}` - Get detailed director information

### Genres
- `GET /api/genres` - Get all genres
- `GET /api/genres/{id}` - Get detailed genre information

### System
- `GET /api/health` - Health check
- `GET /` - Root endpoint

---

## Detailed API Reference

### Movies Endpoints

#### Get All Movies
```http
GET /api/movies
```

**Query Parameters:**
| Parameter | Type | Description | Example |
|-----------|------|-------------|---------|
| genre | string | Filter by genre name | `?genre=Action` |
| director | string | Filter by director name | `?director=Christopher Nolan` |
| actor | string | Filter by actor name | `?actor=Leonardo DiCaprio` |
| year | integer | Filter by release year | `?year=2010` |

**Example Requests:**
```bash
# Get all movies
curl http://localhost:8000/api/movies

# Filter by genre
curl http://localhost:8000/api/movies?genre=Action

# Filter by director
curl http://localhost:8000/api/movies?director=Christopher%20Nolan

# Filter by year
curl http://localhost:8000/api/movies?year=2010

# Combine filters
curl http://localhost:8000/api/movies?genre=Action&year=2010
```

**Response Example:**
```json
[
  {
    "_id": "1",
    "title": "Inception",
    "release_year": 2010,
    "director_id": "1",
    "actor_ids": ["1"],
    "genre_ids": ["1", "4", "5"],
    "duration": 148,
    "rating": 8.8,
    "description": "A thief who steals corporate secrets...",
    "poster_url": "https://example.com/poster.jpg",
    "reviews": [
      {
        "user": "FilmFan123",
        "rating": 9,
        "comment": "Mind-bending masterpiece!"
      }
    ]
  }
]
```

#### Get Movie Detail
```http
GET /api/movies/{id}
```

**Path Parameters:**
| Parameter | Type | Description |
|-----------|------|-------------|
| id | string | Movie ID |

**Example Request:**
```bash
curl http://localhost:8000/api/movies/1
```

**Response Example:**
```json
{
  "_id": "1",
  "title": "Inception",
  "release_year": 2010,
  "director_id": "1",
  "actor_ids": ["1"],
  "genre_ids": ["1", "4", "5"],
  "duration": 148,
  "rating": 8.8,
  "description": "A thief who steals corporate secrets...",
  "poster_url": "https://example.com/poster.jpg",
  "reviews": [],
  "director": {
    "_id": "1",
    "name": "Christopher Nolan",
    "birth_year": 1970,
    "nationality": "British-American",
    "biography": "Known for complex narratives..."
  },
  "actors": [
    {
      "_id": "1",
      "name": "Leonardo DiCaprio",
      "birth_year": 1974,
      "nationality": "American",
      "biography": "Academy Award-winning actor..."
    }
  ],
  "genres": [
    {
      "_id": "1",
      "name": "Action",
      "description": "High-energy films..."
    }
  ]
}
```

---

### Actors Endpoints

#### Get All Actors
```http
GET /api/actors
```

**Query Parameters:**
| Parameter | Type | Description | Example |
|-----------|------|-------------|---------|
| movie | string | Filter by movie title | `?movie=Inception` |
| genre | string | Filter by genre name | `?genre=Action` |

**Example Requests:**
```bash
# Get all actors
curl http://localhost:8000/api/actors

# Filter by movie
curl http://localhost:8000/api/actors?movie=Inception

# Filter by genre
curl http://localhost:8000/api/actors?genre=Action
```

**Response Example:**
```json
[
  {
    "_id": "1",
    "name": "Leonardo DiCaprio",
    "birth_year": 1974,
    "nationality": "American",
    "biography": "Academy Award-winning actor known for diverse roles"
  }
]
```

#### Get Actor Detail
```http
GET /api/actors/{id}
```

**Response Example:**
```json
{
  "_id": "1",
  "name": "Leonardo DiCaprio",
  "birth_year": 1974,
  "nationality": "American",
  "biography": "Academy Award-winning actor...",
  "movies": [
    {
      "_id": "1",
      "title": "Inception",
      "release_year": 2010,
      "rating": 8.8
    }
  ]
}
```

---

### Directors Endpoints

#### Get All Directors
```http
GET /api/directors
```

**Example Request:**
```bash
curl http://localhost:8000/api/directors
```

**Response Example:**
```json
[
  {
    "_id": "1",
    "name": "Christopher Nolan",
    "birth_year": 1970,
    "nationality": "British-American",
    "biography": "Known for complex narratives and visual storytelling"
  }
]
```

#### Get Director Detail
```http
GET /api/directors/{id}
```

**Response Example:**
```json
{
  "_id": "1",
  "name": "Christopher Nolan",
  "birth_year": 1970,
  "nationality": "British-American",
  "biography": "Known for complex narratives...",
  "movies": [
    {
      "_id": "1",
      "title": "Inception",
      "release_year": 2010,
      "rating": 8.8
    }
  ]
}
```

---

### Genres Endpoints

#### Get All Genres
```http
GET /api/genres
```

**Example Request:**
```bash
curl http://localhost:8000/api/genres
```

**Response Example:**
```json
[
  {
    "_id": "1",
    "name": "Action",
    "description": "High-energy films with physical stunts and chases"
  }
]
```

#### Get Genre Detail
```http
GET /api/genres/{id}
```

**Response Example:**
```json
{
  "_id": "1",
  "name": "Action",
  "description": "High-energy films...",
  "movies": [
    {
      "_id": "1",
      "title": "Inception",
      "release_year": 2010,
      "rating": 8.8
    }
  ]
}
```

---

### System Endpoints

#### Health Check
```http
GET /api/health
```

**Response:**
```json
{
  "status": "healthy",
  "message": "Movie Explorer API is running!"
}
```

#### Root
```http
GET /
```

**Response:**
```json
{
  "message": "🎬 Welcome to Movie Explorer API!",
  "docs": "/docs",
  "redoc": "/redoc",
  "version": "1.0.0",
  "status": "running"
}
```

---

## Error Responses

### 404 Not Found
```json
{
  "detail": "Movie not found"
}
```

### 500 Internal Server Error
```json
{
  "detail": "An internal server error occurred",
  "message": "Error details here"
}
```

---

## CORS Configuration

The API allows requests from:
- `http://localhost:3000` (Frontend development)
- `http://localhost:5173` (Vite development)

All HTTP methods and headers are allowed.

---

## Rate Limiting

Currently no rate limiting is implemented. This is suitable for development.

---

## Authentication

No authentication is required for this project.

---

## Data Models

### Movie
```typescript
{
  _id: string
  title: string
  release_year: number
  director_id: string
  actor_ids: string[]
  genre_ids: string[]
  duration: number
  rating: number (0-10)
  description: string
  poster_url: string | null
  reviews: Review[]
}
```

### Actor
```typescript
{
  _id: string
  name: string
  birth_year: number
  nationality: string
  biography: string
}
```

### Director
```typescript
{
  _id: string
  name: string
  birth_year: number
  nationality: string
  biography: string
}
```

### Genre
```typescript
{
  _id: string
  name: string
  description: string
}
```

### Review
```typescript
{
  user: string
  rating: number (1-10)
  comment: string
}
```

---

## Testing the API

### Using curl
```bash
# Test health endpoint
curl http://localhost:8000/api/health

# Get all movies
curl http://localhost:8000/api/movies

# Get movie with filters
curl "http://localhost:8000/api/movies?genre=Action&year=2010"
```

### Using Python
```python
import requests

# Get all movies
response = requests.get('http://localhost:8000/api/movies')
movies = response.json()
print(movies)

# Get filtered movies
response = requests.get('http://localhost:8000/api/movies', 
                       params={'genre': 'Action', 'year': 2010})
movies = response.json()
print(movies)
```

### Using JavaScript
```javascript
// Get all movies
fetch('http://localhost:8000/api/movies')
  .then(response => response.json())
  .then(data => console.log(data));

// Get filtered movies
fetch('http://localhost:8000/api/movies?genre=Action&year=2010')
  .then(response => response.json())
  .then(data => console.log(data));
```

---

## Best Practices

1. **Use Filters**: Apply backend filtering instead of filtering data in frontend
2. **Error Handling**: Always handle potential errors in your API calls
3. **Caching**: Consider caching frequently accessed data
4. **Pagination**: For production, implement pagination for large datasets
5. **Validation**: API validates all inputs using Pydantic models

---

For more details, visit the interactive documentation at http://localhost:8000/docs
