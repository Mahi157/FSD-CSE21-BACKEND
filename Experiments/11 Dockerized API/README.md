# Experiment 11: Dockerized API

This Compose setup builds the student REST API from `Experiments/09 Student
CRUD` and starts it with MongoDB.

From this directory, run:

```powershell
docker compose up --build
```

The API is available at `http://localhost:5000/students`. Docker is required;
the image could not be built in this workspace because Docker is unavailable.
