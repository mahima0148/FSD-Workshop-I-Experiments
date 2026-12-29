# Experiment 11: Docker

## Aim
Containerize a Node.js + Express + Mongoose service and run it alongside MongoDB using Docker Compose.

## Run
```bash
docker compose up --build -d
curl -i http://localhost:5003/health
docker compose down
```
