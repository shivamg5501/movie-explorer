# 🎓 Beginner's Guide to Movie Explorer Platform

This guide will walk you through everything you need to know as a beginner!

## 📚 Table of Contents
1. [What You Need](#what-you-need)
2. [Installing Prerequisites](#installing-prerequisites)
3. [Getting the Project](#getting-the-project)
4. [Running the Project](#running-the-project)
5. [Understanding the Project](#understanding-the-project)
6. [Making Changes](#making-changes)
7. [Pushing to GitHub](#pushing-to-github)
8. [Troubleshooting](#troubleshooting)

---

## What You Need

Before starting, you need three things installed on your computer:

1. **Docker Desktop** - Runs the application in containers
2. **Git** - Manages your code versions
3. **A Code Editor** - VS Code is recommended (optional but helpful)

---

## Installing Prerequisites

### Step 1: Install Docker Desktop

1. Go to https://www.docker.com/products/docker-desktop/
2. Download for your operating system (Windows/Mac/Linux)
3. Install it
4. Open Docker Desktop and make sure it's running (you should see a whale icon)

### Step 2: Install Git

1. Go to https://git-scm.com/downloads
2. Download for your operating system
3. Install it with default settings
4. Open terminal/command prompt and type: `git --version`
5. If you see a version number, Git is installed!

### Step 3: Install VS Code (Optional)

1. Go to https://code.visualstudio.com/
2. Download and install
3. This makes editing code much easier!

---

## Getting the Project

### If You Downloaded the ZIP:

1. Extract the ZIP file to a folder (e.g., Desktop)
2. Open terminal/command prompt
3. Navigate to the folder:
   ```bash
   cd Desktop/movie-explorer-platform
   ```

### If You're Cloning from GitHub:

1. Open terminal/command prompt
2. Go to where you want the project:
   ```bash
   cd Desktop
   ```
3. Clone the repository:
   ```bash
   git clone YOUR_GITHUB_URL_HERE
   cd movie-explorer-platform
   ```

---

## Running the Project

### Starting Everything (Easy Way):

1. Make sure Docker Desktop is running
2. Open terminal in the project folder
3. Run this ONE command:
   ```bash
   docker-compose up --build
   ```
4. Wait 2-3 minutes for everything to set up
5. Open your browser and go to:
   - **Frontend**: http://localhost:3000
   - **API Docs**: http://localhost:8000/docs

### Stopping the Application:

1. Press `Ctrl + C` in the terminal
2. Then run:
   ```bash
   docker-compose down
   ```

---

## Understanding the Project

### Project Structure Explained:

```
movie-explorer-platform/
├── backend/              ← Python API (the server)
│   ├── app/             ← Main application code
│   │   ├── main.py     ← Entry point
│   │   ├── routes.py   ← API endpoints
│   │   ├── models.py   ← Data models
│   │   └── database.py ← Database connection
│   └── tests/           ← Backend tests
│
├── frontend/            ← React application (the website)
│   ├── src/            ← Source code
│   │   ├── components/ ← Reusable UI pieces
│   │   ├── pages/      ← Full pages
│   │   ├── services/   ← API calls
│   │   └── App.jsx     ← Main app
│   └── tests/          ← Frontend tests
│
└── docker-compose.yml  ← Runs everything together
```

### What Each Technology Does:

- **Docker**: Packages everything so it works on any computer
- **FastAPI (Backend)**: Python framework that handles data
- **MongoDB**: Database that stores movie information
- **React (Frontend)**: JavaScript library that creates the website
- **Vite**: Fast build tool for React
- **Tailwind CSS**: Makes styling easy

---

## Making Changes

### Editing the Frontend:

1. Open `frontend/src/` in VS Code
2. Find the file you want to edit (e.g., `pages/Home.jsx`)
3. Make your changes
4. Save the file
5. The browser will automatically refresh!

### Editing the Backend:

1. Open `backend/app/` in VS Code
2. Find the file you want to edit (e.g., `routes.py`)
3. Make your changes
4. Save the file
5. The server will automatically restart!

### Common Files to Edit:

- **Home Page**: `frontend/src/pages/Home.jsx`
- **Styling**: `frontend/src/index.css`
- **API Routes**: `backend/app/routes.py`
- **Data Models**: `backend/app/models.py`

---

## Pushing to GitHub

### First Time Setup:

1. Create a new repository on GitHub.com
2. DON'T initialize with README (we already have one)
3. Copy the repository URL
4. In your terminal, run:

```bash
# Initialize git (if not already done)
git init

# Add all files
git add .

# Commit with a message
git commit -m "Initial commit: Movie Explorer Platform"

# Set the main branch
git branch -M main

# Add your GitHub repository
git remote add origin YOUR_GITHUB_URL

# Push to GitHub
git push -u origin main
```

### Making Changes Later:

```bash
# Check what changed
git status

# Add changed files
git add .

# Commit with a message describing your changes
git commit -m "Added new feature to homepage"

# Push to GitHub
git push
```

---

## Troubleshooting

### Problem: "Docker command not found"
**Solution**: Install Docker Desktop and make sure it's running

### Problem: "Port already in use"
**Solution**: Another app is using the port. Stop it or run:
```bash
docker-compose down
docker-compose up --build
```

### Problem: "Cannot connect to backend"
**Solution**: 
1. Check if backend is running: http://localhost:8000/docs
2. Check Docker Desktop - make sure all 3 containers are running
3. Restart everything:
   ```bash
   docker-compose down
   docker-compose up --build
   ```

### Problem: "Changes not showing"
**Solution**: Clear your browser cache or hard refresh:
- Chrome/Firefox: `Ctrl + Shift + R` (Windows) or `Cmd + Shift + R` (Mac)
- Or just close and reopen your browser

### Problem: "MongoDB connection failed"
**Solution**: 
1. Make sure Docker Desktop is running
2. Run `docker-compose down` then `docker-compose up --build`

---

## Learning Resources

### Learn More About:

**Docker**:
- https://docs.docker.com/get-started/

**React**:
- https://react.dev/learn

**FastAPI**:
- https://fastapi.tiangolo.com/tutorial/

**Tailwind CSS**:
- https://tailwindcss.com/docs

**Git & GitHub**:
- https://guides.github.com/

---

## Getting Help

If you're stuck:

1. Check the troubleshooting section above
2. Read the error message carefully
3. Google the error message
4. Check if Docker Desktop is running
5. Try rebuilding: `docker-compose up --build`

---

## Next Steps

Once you're comfortable:

1. Try adding a new page
2. Modify the styling
3. Add new API endpoints
4. Add more sample data
5. Deploy online (Heroku, Vercel, etc.)

---

**Remember**: Everyone was a beginner once! Don't be afraid to make mistakes - that's how you learn! 🚀

**Happy Coding!**
