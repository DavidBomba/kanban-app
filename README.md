# Kanban App

A fullstack task management application inspired by Trello, built with React, Node.js, Express and MongoDB.

**[Live Demo](https://kanban-app-frontend.onrender.com)**

## Features

- User registration and login with JWT authentication.
- Create and delete boards.
- Create, rename and delete columns.
- Create, edit and delete task cards.
- Move cards between columns.
- Add descriptions and due dates to cards.

## Tech Stack

| Area | Technologies |
|---|---|
| Frontend | React, Vite, Axios |
| Backend | Node.js, Express |
| Database | MongoDB Atlas, Mongoose |
| Authentication | JWT, bcrypt |

## Project Structure

```text
kanban-app/
├── client/     # React frontend
└── server/     # Express REST API
```

## Getting Started

### Prerequisites

- Node.js
- MongoDB Atlas account

### Backend

```bash
cd server
npm install
```

Create a `.env` file using `.env.example` and configure the required environment variables.

Start the development server:

```bash
npm run dev
```

### Frontend

```bash
cd client
npm install
```

Create a `.env` file using `.env.example` and configure the API URL.

Start the development server:

```bash
npm run dev
```

The frontend runs on `http://localhost:5173` and the backend on `http://localhost:3001`.

## Future Improvements

- Drag and drop functionality.
- Board sharing and collaboration between users.
