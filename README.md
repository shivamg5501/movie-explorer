# 🎬 Movie Explorer Platform
I used AI tools to assist with setup, debugging, and boilerplate code, while ensuring full understanding and ownership of the implementation.
A full-stack movie exploration application built with React (Frontend) and FastAPI (Backend) with MongoDB database .

## 📋 Prerequisites

Before you start, make sure you have these installed on your computer:

1. **Docker Desktop** - [Download here](https://www.docker.com/products/docker-desktop/)
2. **Git** - [Download here](https://git-scm.com/downloads)
3. **VS Code** (Optional but recommended) - [Download here](https://code.visualstudio.com/)

## 🚀 Quick Start Guide for Beginners

### Step 1: Download the Project

1. Open your terminal (Command Prompt on Windows, Terminal on Mac/Linux)
2. Navigate to where you want to save the project:
   ```bash
   cd Desktop
   ```
3. Clone this repository:
   ```bash
   git clone <your-github-repo-url>
   cd movie-explorer-platform
   ```

### Step 2: Run the Application

1. Make sure Docker Desktop is running on your computer
2. In the terminal, run this single command:
   ```bash
   docker-compose up --build
   ```
3. Wait for 2-3 minutes while everything sets up
4. Open your browser and go to:
   - **Frontend**: http://localhost:3000
   - **Backend API Docs**: http://localhost:8000/docs
   - **MongoDB**: Available on port 27017

### Step 3: Stop the Application

When you're done, press `Ctrl + C` in the terminal, then run:
```bash
docker-compose down
```

## 📁 Project Structure

```
movie-explorer-platform/
├── backend/                 # Python FastAPI backend
│   ├── app/
│   │   ├── main.py         # Main application file
│   │   ├── models.py       # Database models
│   │   ├── routes.py       # API endpoints
│   │   └── database.py     # Database connection
│   ├── tests/              # Backend tests
│   ├── requirements.txt    # Python dependencies
│   └── Dockerfile          # Backend Docker config
├── frontend/               # React frontend
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── pages/          # Page components
│   │   ├── services/       # API calls
│   │   └── App.jsx         # Main app component
│   ├── tests/              # Frontend tests
│   ├── package.json        # Node dependencies
│   └── Dockerfile          # Frontend Docker config
├── docker-compose.yml      # Docker orchestration
└── README.md               # This file
```

## 🎯 Features

### Backend APIs
- **Movies**: Browse, filter by genre/director/year/actor
- **Actors**: View actor profiles and their filmography
- **Directors**: View director profiles and their films
- **Genres**: Explore movies by genre

### Frontend Features
- Browse all movies with details
- Filter movies by genre, director, actor, or year
- View detailed movie pages with cast and crew
- View actor and director profiles
- Favorites section (stored locally)
- Responsive design

## 🧪 Running Tests

### Backend Tests
```bash
docker-compose exec backend pytest
```

### Frontend Tests
```bash
docker-compose exec frontend npm test
```

## 📚 API Documentation

Once the backend is running, visit:
- **Swagger UI**: http://localhost:8000/docs
- **ReDoc**: http://localhost:8000/redoc

### Sample API Endpoints:

- `GET /api/movies` - Get all movies
- `GET /api/movies?genre=Action` - Filter by genre
- `GET /api/movies?year=2024` - Filter by year
- `GET /api/movies/{id}` - Get movie details
- `GET /api/actors` - Get all actors
- `GET /api/directors` - Get all directors
- `GET /api/genres` - Get all genres

## 🐛 Troubleshooting

### Problem: Docker command not found
**Solution**: Install Docker Desktop and make sure it's running

### Problem: Port already in use
**Solution**: Stop other applications using ports 3000, 8000, or 27017
```bash
docker-compose down
# Then try again
docker-compose up --build
```

### Problem: Changes not showing up
**Solution**: Rebuild the containers
```bash
docker-compose down
docker-compose up --build
```

## 📤 Pushing to GitHub

### First Time Setup:

1. Create a new repository on GitHub (don't initialize with README)
2. In your terminal, run:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Movie Explorer Platform"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO-NAME.git
   git push -u origin main
   ```

### Updating Later:
```bash
git add .
git commit -m "Your commit message here"
git push
```

## 🛠️ Development Mode (Without Docker)

If you want to run the project without Docker:

### Backend:
```bash
cd backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```

### Frontend:
```bash
cd frontend
npm install
npm run dev
```

### MongoDB:
Install MongoDB locally or use MongoDB Atlas (cloud)

## 📦 Technologies Used

### Backend
- **FastAPI** - Modern Python web framework
- **MongoDB** - NoSQL database
- **Motor** - Async MongoDB driver
- **Pydantic** - Data validation
- **Pytest** - Testing framework

### Frontend
- **React** - UI library
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **Axios** - HTTP client
- **React Router** - Navigation
- **Vitest** - Testing framework

## 📝 Sample Data

The application comes pre-loaded with sample movie data including:
- Popular movies with ratings
- Famous actors and directors
- Multiple genres
- Mock reviews and ratings

## 🎨 Design Patterns Used

- **Repository Pattern** - Database abstraction
- **Service Layer** - Business logic separation
- **Component-Based Architecture** - React components
- **RESTful API Design** - Standard HTTP methods
- **Error Handling** - Comprehensive error responses

## 🔒 Edge Cases Handled

- No movies available message
- Invalid filter parameters
- Database connection errors
- API timeout handling
- Empty search results
- Invalid movie/actor/director IDs

## 👨‍💻 For Beginners

### What is Docker?
Docker packages your application with all its dependencies so it runs the same on any computer.

### What is an API?
An API (Application Programming Interface) is how the frontend talks to the backend to get data.

### What is MongoDB?
MongoDB is a database that stores data in JSON-like format, making it easy to work with.

### Project Flow:
1. Frontend (React) makes requests to Backend (FastAPI)
2. Backend queries MongoDB database
3. Backend sends data back to Frontend
4. Frontend displays data to users

## 📞 Need Help?

If you're stuck:
1. Check the troubleshooting section above
2. Make sure Docker Desktop is running
3. Try rebuilding: `docker-compose up --build`
4. Check if ports 3000, 8000, 27017 are free

## 📄 License

MIT License - Feel free to use this project for learning!

---

**Happy Coding! 🚀**

Made with ❤️ for learning full-stack development
