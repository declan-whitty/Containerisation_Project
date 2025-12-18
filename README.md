# Containerised Node.js + MongoDB Application

## Project Overview

This project shows how to use Docker and Docker Compose to containerise a basic Node.js application. The application exposes basic API endpoints, connects to a MongoDB database, and is constructed using Express and Mongoose. The project's objective is to demonstrate environment variable management, best practices for containerisation, and a clean service architecture that can be used for local development or future deployment through CI/CD pipelines.

---

## Architecture Overview

The architecture consists of two Docker containers running in a shared bridge network:

- **App Container (Node.js):** Runs the Express server and connects to MongoDB using `mongoose`.
- **Database Container (MongoDB):** Stores application data and uses a named volume for persistence.
- **Docker Network:** Ensures communication between containers using internal hostnames.
- **Volume (mongo-data):** Binds MongoDB data to persist it across container restarts.
- **Environment Variables:** Injected from a `.env` file to avoid hardcoding secrets.

### Diagram

![Architecture Diagram](./architecture-diagram.png)

---

## Architecture Explanation

This diagram represents a containerised Node.js application connected to a MongoDB database using Docker Compose. The setup contains two services: a Node.js app container and a MongoDB container. Both containers are attached to the same Docker bridge network, allowing them to communicate directly without exposing MongoDB to the external network.

The application connects to MongoDB via the environment variable `MONGO_URI`, which is set to `mongodb://mongo:27017/mydatabase`. MongoDB uses a named Docker volume (`mongo-data`) for persistent storage, ensuring the database remains intact across restarts.

By separating services into containers and managing them with Docker Compose, this setup ensures reproducibility, scalability, and ease of development. Environment variables prevent hardcoding sensitive configuration details, and container networking abstracts infrastructure concerns away from application code.

---

## Containerisation Justification

This project uses a `Dockerfile` to define the environment for the Node.js application. It specifies Node.js 18 as the base image, installs dependencies, and starts the application with `node server.js`. This approach ensures consistent execution across different environments.

A `docker-compose.yml` file is used to orchestrate the multi-container setup. It defines both the Node.js app and the MongoDB service. Services are configured with shared networks, volumes, and environment variables via a `.env` file.

### Key Features

- **Multi-container orchestration**: Docker Compose manages dependencies and service coordination.
- **Volumes**: MongoDB uses a named volume (`mongo-data`) to persist data.
- **Environment Variables**: Sensitive configuration such as `MONGO_URI` and `PORT` are defined in `.env` and excluded via `.gitignore`.
- **Network Isolation**: Internal container communication is secured via Docker bridge network.
- **Scalability**: This structure allows easy transition to CI/CD workflows or cloud deployment.

---

## Ignore Files & Environment Variables

- `.gitignore`: Excludes sensitive files (like `.env`) and `node_modules` from Git tracking.
- `.dockerignore`: Prevents unnecessary files (like `.git`, `node_modules`, etc.) from being copied into the Docker image, improving build performance.
- `.env`: Stores environment variables (like `MONGO_URI`) securely during development. Excluded from both Git and Docker builds.

---

## CI/CD & Secrets (Justification)

The build and deployment process would be automated in a real-world setting using CI/CD platforms such as **GitHub Actions**, **GitLab CI**, or **Render**. In order to safely store and inject sensitive environment variables (such as API keys and database credentials) during the build or deployment process, these platforms also provide secret management systems.

For instance, to prevent hardcoding or `.env` file exposure, the `MONGO_URI` could be safely saved in GitHub Secrets and injected into the container environment at runtime.

---

## Usage Instructions

1. **Clone the repository:**
   ```bash
   git clone https://github.com/declan-whitty/Containerisation_Project.git
   cd Containerisation_Project
   ```

2. **Create a `.env` file** (you can copy from `.env.example`):
   ```env
   PORT=3000
   MONGO_URI=mongodb://mongo:27017/mydatabase
   ```

3. **Start the application:**
   ```bash
   docker-compose up --build
   ```

4. **Access your app:**
   Visit http://localhost:3000
