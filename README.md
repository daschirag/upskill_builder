# SkillForge

SkillForge is a full-stack project with a React frontend and Node.js backend. It includes user authentication, profile management, assessments, projects, and leaderboard support.

## Project structure

- `client/` — React frontend application
- `server/` — Express.js backend API
- `server/config/` — database configuration
- `server/controllers/` — request handlers
- `server/models/` — Mongoose data models
- `server/routes/` — API routes
- `server/middleware/` — authentication and error handling

## Cleanup note

This repository was cleaned to remove helper Python scripts (`*.py`) that were not part of the core Node/React project.

## Getting started

1. Install server dependencies:
   ```bash
   cd server
   npm install
   ```
2. Install client dependencies:
   ```bash
   cd ../client
   npm install
   ```
3. Run the server and client separately.

## Version control

This project has been initialized as a git repository in the `skillforge` folder.

## Recommended git workflow

- `git add .`
- `git commit -m "Initialize SkillForge project and clean helper scripts"`
- Add a remote and push:
  ```bash
  git remote add origin <your-git-remote-url>
  git push -u origin main
  ```
