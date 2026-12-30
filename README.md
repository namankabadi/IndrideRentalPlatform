# Indiride Vehicle Rental Platform

Indiride is a local vehicle-rental system with customer and owner accounts, vehicle listing and search, booking lifecycle management, payments and wallets, notifications, support tickets, and an admin analytics dashboard.

## Technology

- React 18 frontend
- Spring Boot microservices
- Spring Cloud API Gateway
- MySQL for customer and owner accounts
- MongoDB for vehicles, bookings, payments, wallets, notifications, and support
- Docker and Docker Compose

## Ports

| Component | Local URL |
|---|---|
| Frontend | http://localhost:3000 |
| API Gateway | http://localhost:8080 |
| Customer service | http://localhost:4000 |
| Owner service | http://localhost:4200 |
| Vehicle/search service | http://localhost:8600 |
| Booking service | http://localhost:8700 |
| Payment service | http://localhost:8750 |
| Wallet service | http://localhost:5050 |
| Notification service | http://localhost:8760 |
| Admin/support service | http://localhost:8780 |

## Quick Start with Docker

Requirements:

- Docker Desktop with Linux containers
- Docker Compose
- Free ports: 3000, 8080, 3306, and 27017

Copy the environment template:

```cmd
copy .env.example .env
```

Edit `.env` before use. Then run:

```cmd
cd /d d:\Indiride\Indiride_Capstone
docker compose up --build -d
docker compose ps
```

Open http://localhost:3000.

Full setup, API smoke tests, database commands, feature testing, and cleanup are documented in [LOCAL_SETUP_AND_TESTING.md](LOCAL_SETUP_AND_TESTING.md).

## Stop and Reset

```cmd
docker compose down
```

This keeps database volumes.

```cmd
docker compose down -v
```

This deletes all Docker MySQL and MongoDB data.

## Security

Do not commit real database passwords, JWT signing secrets, admin passwords, uploaded personal data, or environment files.

Before pushing:

```cmd
git status
git diff
```

## Push to GitHub

The repository is initialized locally but has no remote or commit yet.

Create an empty GitHub repository, then run:

```cmd
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git
git add -A
git commit -m "Initial commit: Indiride vehicle rental platform"
git push -u origin main
```

If GitHub blocks password authentication, authenticate with GitHub CLI:

```cmd
gh auth login
gh auth setup-git
```

Never commit `.env`, Docker volumes, database exports, `node_modules`, Maven `target`, or Gradle build outputs.
