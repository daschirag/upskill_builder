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

All helper Python files (`*.py`) have been removed from this repository.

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
3. Run server and client separately.

## Git

This repository is initialized in the `skillforge` folder.

## Notes

- `node_modules/` folders are ignored.
- Keep the repository focused on the Node/React project.
