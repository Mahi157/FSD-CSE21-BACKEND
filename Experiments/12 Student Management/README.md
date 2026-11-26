# Experiment 12: Student Management System

React, Express, and MongoDB student management app with create, list, update,
and delete features. The Dockerfile builds the React frontend and serves it
through Express alongside the MongoDB-backed API.

## Run with Docker

From this directory, run:

```powershell
docker compose up --build
```

Open `http://localhost:5000`. Docker is required and is not installed in the
current workspace, so the container build remains unverified.

## Render deployment

`render.yaml` defines the Docker web service. Before deploying, push the project
to GitHub, create a MongoDB Atlas database, and provide its connection string as
the `MONGODB_URI` secret in Render. The live deployment and submission links
still need to be added after you deploy.
