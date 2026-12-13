# Kanban App

Fullstack Kanban task manager built with React, Express and MongoDB.


## Tech stack

- **Frontend:** React (Vite), Axios
- **Backend:** Node.js, Express, Mongoose
- **Database:** MongoDB Atlas
- **Auth:** JWT, bcrypt

## Planned features

- [x] User registration and login
- [x] Create and delete boards
- [x] Create, rename and delete columns
- [x] Create, move and delete cards
- [x] Edit card title, description and due date
- [ ] Drag and drop
- [ ] Share boards with other users

## Getting started

You need Node.js and a MongoDB Atlas cluster.

### Backend

    cd server
    npm install
    cp .env.example .env   # then fill in the values
    npm run dev

### Frontend

    cd client
    npm install
    cp .env.example .env
    npm run dev

The API runs on http://localhost:3001 and the app on http://localhost:5173.