# Kahoot Clone

A simple Kahoot-inspired quiz application built using React, Node.js, Express, and MongoDB.

## Features

- Create Quiz Room
- Join Room using PIN
- Lobby Screen
- Display Joined Players
- Start Quiz
- Answer Questions
- Leaderboard / Scoreboard
- MongoDB Data Storage

## Tech Stack

### Frontend
- React
- Vite
- Axios

### Backend
- Node.js
- Express.js

### Database
- MongoDB
- Mongoose

## Project Structure

```
kahoot-clone
│
├── client
│   ├── src
│   ├── pages
│   └── api
│
├── server
│   ├── routes
│   ├── models
│   ├── config
│   └── index.js
│
└── README.md
```

## Installation

### Backend

```bash
cd server
npm install
node index.js
```

Backend runs on:

```text
http://localhost:3001
```

### Frontend

```bash
cd client
npm install
npm run dev
```

Frontend runs on:

```text
http://localhost:5173
```

## Application Flow

1. Create Room
2. Join Room using PIN
3. Enter Lobby
4. View Participants
5. Start Quiz
6. Answer Question
7. View Leaderboard

## Author

Sundram Kumar
