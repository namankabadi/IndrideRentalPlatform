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



## System Architecture

The following diagram illustrates the Indiride Vehicle Rental Platform architecture, including the React frontend, Spring Cloud API Gateway, Spring Boot microservices, and database interactions.

<p align="center">
  <img
    src="Indiride Vehicle Rental Architecture.png"
    alt="Indiride Vehicle Rental Platform Architecture"
    width="100%"
  />
</p>


