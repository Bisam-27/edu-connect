# EduConnectPakistan Backend

This directory contains the Node.js/Express backend for the EduConnectPakistan platform.



# Overview
I developed this Node.js/Express backend for EduConnectPK, providing API endpoints for the tutoring platform. The server handles user authentication, session management, tutor profiles, and administrative functions.

# Features
I implemented the following features:

JWT-based authentication: 

RESTful API endpoints for all platform functionality
MongoDB data models with Mongoose
Role-based access control (student, tutor, admin)
Reporting and analytics for administrators
# Installation
I set up the project with these dependencies:

Express
Mongoose
JWT
bcryptjs
cors
dotenv
# To install all dependencies, I run:

npm install

Thought for 1 secondHere are the updated server and root README files with your specific environment variables:



## Environment Setup

I created a `.env` file in the server directory with:


MONGO_URI=mongodb+srv://admin:EduConnectPakistan@cluster0.uabe89x.mongodb.net/educonnectpakistan
PORT=5000
JWT_SECRET=mysecretkey123


## Running the Server

I start the server in development mode with:


npm run dev


This runs the server with nodemon for automatic reloading during development.

For production, I use:


npm start


The server runs on port 5000 as specified in the environment variables.

## API Routes

I organized the API with these main route groups:

- `/api/auth`: Authentication endpoints

- POST `/register`: Register new users
- POST `/login`: Authenticate users



- `/api/tutor`: Tutor profile management

- POST `/profile`: Create tutor profile
- GET `/profile`: Get tutor's own profile
- PUT `/profile`: Update tutor profile
- GET `/approved`: Get all approved tutors
- GET `/search`: Search tutors with filters



- `/api/session`: Session booking and management

- POST `/book`: Book a new session
- POST `/accept`: Accept a pending session
- POST `/decline`: Decline a session
- POST `/complete`: Mark session as completed
- GET `/my-sessions`: Get user's sessions
- GET `/tutor-sessions`: Get tutor's sessions



- `/api/admin`: Administrative functions

- GET `/stats`: Get platform statistics
- GET `/pending-tutors`: Get tutors pending verification
- POST `/update-tutor-verification`: Approve/reject tutors
- GET `/reports/*`: Various reporting endpoints



- `/api/review`: Review submission and retrieval

- POST `/submit`: Submit a review
- GET `/tutor/:tutorId`: Get reviews for a tutor



- `/api/wishlist`: Student wishlist management

- POST `/add`: Add tutor to wishlist
- POST `/remove`: Remove tutor from wishlist
- GET `/`: Get student's wishlist





## Data Models

I designed the following MongoDB models:

- User: Basic user information and authentication
- TutorProfile: Tutor details, subjects, and availability
- Session: Booking details between students and tutors
- Review: Ratings and feedback for completed sessions