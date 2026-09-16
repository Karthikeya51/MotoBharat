# MotoBharat Backend Architecture & REST API Documentation

This directory contains the Node.js, Express, JavaScript, and MongoDB backend for **MotoBharat — Biker Community Platform**.

---

## 1. Architecture Overview

```
backend/
├── src/
│   ├── config/
│   │   └── db.js             # MongoDB connection (Mongoose)
│   ├── controllers/
│   │   ├── authController.js # JWT registration, login, profile
│   │   ├── rideController.js # Discovery, pagination, registration
│   │   ├── communityController.js # Posts, likes, comment threads
│   │   └── adminController.js# Attendance, moderation, analytics
│   ├── middleware/
│   │   └── auth.js           # Bearer JWT verification & Role Guard
│   ├── models/
│   │   ├── User.js
│   │   ├── Ride.js
│   │   ├── RideRegistration.js
│   │   ├── Post.js
│   │   └── ModerationReport.js
│   ├── routes/
│   │   └── api.js            # REST router mounting /api/*
│   └── server.js             # Express server with Helmet & CORS
├── package.json
└── README.md
```

---

## 2. Database Setup

Install MongoDB locally and make sure it is running, or use a MongoDB Atlas connection string. Mongoose creates the configured database and collections when the API first connects and writes data.

---

## 3. Environment Variables (`.env`)

Create a `.env` file in `backend/`:

```env
PORT=5001
NODE_ENV=development
MONGO_URI=mongodb://localhost:27017/motobharat
JWT_SECRET=motobharat_super_secure_jwt_secret_2026
```

---

## 4. REST API Endpoint Contracts

### Authentication

- `POST /api/auth/register` — Create new rider account (Name, Email, Password, City, Bike)
- `POST /api/auth/login` — Sign in with Email & Password, returns JWT token & User
- `GET /api/auth/me` — Retrieve current authenticated member session

### Rides & Discovery

- `GET /api/rides?status=upcoming&type=Sunday+Ride&city=Warangal&page=1&limit=9` — Paginated ride search with filters
- `GET /api/rides/:slug` — Retrieve full ride details, waypoints, and itinerary
- `POST /api/rides/:rideId/register` — Submit formal ride registration & emergency contacts
- `DELETE /api/rides/:rideId/register` — Cancel registration and free slot in pack

### Community Feed

- `GET /api/posts?type=Ride+Story&city=Warangal&page=1&limit=10` — Paginated community posts
- `POST /api/posts` — Share new story with category and image
- `POST /api/posts/:postId/like` — Toggle like status
- `POST /api/posts/:postId/report` — Report post for moderation review

### Admin Operations (`role: 'admin'`)

- `GET /api/admin/metrics` — Dashboard KPI counters
- `GET /api/admin/attendance/:rideId` — Check-in attendance roster
- `POST /api/admin/attendance/:rideId/user/:userId` — Mark rider Present or Absent
- `POST /api/admin/reports/:reportId/resolve` — Take action (Dismiss, Warn, Remove, Suspend)
