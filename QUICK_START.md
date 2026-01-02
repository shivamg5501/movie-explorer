# ⚡ Quick Start Guide

Get the Movie Explorer Platform running in 5 minutes!

## 🚀 Super Quick Start

### Prerequisites
✅ Docker Desktop installed and running
✅ That's it! (Git is needed only if cloning from GitHub)

### Commands

```bash
# 1. Navigate to the project folder
cd movie-explorer-platform

# 2. Start everything
docker-compose up --build

# 3. Open your browser to:
# Frontend: http://localhost:3000
# API Docs: http://localhost:8000/docs

# 4. Stop when done (Ctrl+C, then):
docker-compose down
```

---

## 📝 What Just Happened?

Docker automatically:
- ✅ Started MongoDB database
- ✅ Started FastAPI backend on port 8000
- ✅ Started React frontend on port 3000
- ✅ Loaded sample movie data
- ✅ Connected everything together

---

## 🎯 Next Steps

1. **Explore the App**: Go to http://localhost:3000
   - Browse movies
   - Filter by genre, director, year
   - View actor and director profiles
   - Add movies to favorites

2. **Check the API**: Go to http://localhost:8000/docs
   - See all endpoints
   - Test API calls directly
   - View data models

3. **Read Full Documentation**:
   - `README.md` - Complete project overview
   - `BEGINNERS_GUIDE.md` - Detailed beginner tutorial
   - `API_DOCUMENTATION.md` - Full API reference

---

## 🧪 Running Tests

```bash
# Backend tests
docker-compose exec backend pytest

# Frontend tests
docker-compose exec frontend npm test
```

---

## 🐛 Quick Troubleshooting

**Problem**: Can't access the website
**Solution**: Make sure Docker Desktop is running and wait 2-3 minutes after starting

**Problem**: Port already in use
**Solution**: 
```bash
docker-compose down
docker-compose up --build
```

**Problem**: Changes not showing
**Solution**: Hard refresh browser (Ctrl+Shift+R or Cmd+Shift+R)

---

## 📤 Push to GitHub

```bash
# First time only:
git init
git add .
git commit -m "Initial commit"
git remote add origin YOUR_GITHUB_URL
git push -u origin main

# Later updates:
git add .
git commit -m "Your changes description"
git push
```

---

## 📚 Project Structure

```
movie-explorer-platform/
├── backend/          → Python FastAPI server
├── frontend/         → React application
├── docker-compose.yml → Runs everything
└── README.md         → Full documentation
```

---

## 🎓 Learning Path

1. Start with `BEGINNERS_GUIDE.md` if you're new to development
2. Read `README.md` for full project details
3. Check `API_DOCUMENTATION.md` for API reference
4. Explore the code and make changes!

---

## ⚙️ Development Workflow

1. Make changes to code
2. Save file
3. Changes auto-reload (no need to restart!)
4. Refresh browser to see updates

---



The project is now running. Visit http://localhost:3000 to start exploring!

