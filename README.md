# Online Complaint Management System

A MERN stack application for managing complaints with user and admin roles.

## Features

### User Features
- User registration and login
- Submit complaints with title, description, department, and priority
- Track complaints using ticket ID
- View public complaints

### Admin Features
- Admin login
- View all complaints
- Update complaint status (Submitted, In Progress, Resolved, Closed)
- Manage complaints

### Public Features
- View public complaints without login
- Home page with navigation

## Tech Stack

- **Frontend**: React, React Router
- **Backend**: Node.js, Express.js
- **Database**: MongoDB
- **Authentication**: JWT

## Project Structure

```
complaint/
├── backend/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── config/
│   └── server.js
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── contexts/
│   │   └── utils/
│   └── public/
└── README.md
```

## Installation

### Backend Setup
```bash
cd backend
npm install
npm start
```

### Frontend Setup
```bash
cd frontend
npm install
npm start
```

## Environment Variables

Create a `.env` file in the backend directory:

```
MONGODB_URI=mongodb://localhost:27017/complaint_management
JWT_SECRET=your_jwt_secret_key
PORT=5000
```
