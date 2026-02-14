# EduConnectPakistan

A MERN stack web platform connecting students with qualified tutors.


## Overview

I developed EduConnectPK, an online tutoring platform connecting students with tutors in Pakistan. The platform facilitates finding qualified tutors, booking sessions, and managing the tutoring process from start to finish.

## Features

I implemented the following key features:
- User registration and authentication with role-based access
- Student dashboard for finding tutors, booking sessions, and managing wishlist
- Tutor dashboard for profile management and session handling
- Admin dashboard for tutor verification and platform analytics
- Real-time session management and scheduling
- Rating and review system

## Tech Stack

I built this project using:
- **Frontend**: React, Redux, Tailwind CSS, Chart.js
- **Backend**: Node.js, Express
- **Database**: MongoDB Atlas
- **Authentication**: JWT

## Project Structure

I organized the project with a client-server architecture:
- `/client`: React frontend application
- `/server`: Node.js/Express backend API

## Getting Started

### Prerequisites

I needed the following installed:
- Node.js (v14+)
- npm or yarn
- MongoDB Atlas account (already configured)

1. I set up the backend:



cd server
npm install


2. I create a `.env` file in the server directory with:


MONGO_URI=mongodb+srv://admin:EduConnectPakistan@cluster0.uabe89x.mongodb.net/educonnectpakistan
PORT=5000
JWT_SECRET=mysecretkey123


3. I set up the frontend:



cd ../client
npm install


### Running the Application

1. I start the backend server:



cd server
npm run dev


2. I start the frontend application (in a new terminal):



cd client
npm start


3. I access the application at [http://localhost:3000](http://localhost:3000)


## User Roles

I implemented three user roles:

- **Student**: Can search for tutors, book sessions, and leave reviews
- **Tutor**: Can create a profile, accept/decline sessions, and manage availability
- **Admin**: Can verify tutors, view platform statistics, and generate reports


# Key Functionalities

# For Students

I implemented features allowing students to:

- Browse and search for tutors by subject, location, and availability
- Add tutors to a wishlist for easy access
- Book sessions with preferred tutors
- Rate and review tutors after completed sessions
- Track session history and status


# For Tutors

I created functionality for tutors to:

- Create and manage their profile with subjects, rates, and availability
- Accept or decline session requests
- Mark sessions as completed
- View their ratings and reviews
- Track earnings and session history


# For Administrators

I built admin tools to:

- Verify tutor profiles before they appear on the platform
- Generate reports on platform usage and performance
- Monitor user activity and session completions
- View analytics on popular subjects and user growth


# Login Credentials for Testing

I created these test accounts for demonstration:

# Admin Account:

- Email: [admin@example.com](mailto:admin@example.com)
- Password: admin123


# Tutor Account:

- Email: [tutor@example.com](mailto:tutor@example.com)
- Password: tutor123


# Student Account:

- Email: [student@example.com](mailto:student@example.com)
- Password: student123

