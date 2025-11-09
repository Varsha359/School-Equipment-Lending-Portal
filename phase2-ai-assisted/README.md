# School Equipment Lending Portal

A full-stack web application for managing equipment lending in schools. Built with React, Node.js, Express, and MongoDB.

## Features

- **User Authentication & Roles**
  - Login/signup for students, staff, and admins
  - Role-based access control (student, staff, admin)
  - JWT token-based authentication

- **Equipment Management**
  - Add, edit, and delete equipment (admin only)
  - Equipment details: name, category, condition, quantity, availability
  - Categories: sports, lab, camera, musical, project, other

- **Borrowing & Return System**
  - Students can request equipment
  - Staff/admin can approve or reject requests
  - Issue equipment and mark as returned
  - Prevents overlapping bookings for the same item

- **Dashboard**
  - Equipment listing with search and filter
  - Filter by category and availability
  - Responsive React frontend

## Tech Stack

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT for authentication
- bcryptjs for password hashing

### Frontend
- React 18
- React Router DOM
- Axios for API calls
- Vite for build tooling

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn

## Installation

### 1. Clone the repository

```bash
cd phase2-ai-assisted
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in the backend directory:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/equipment-lending
JWT_SECRET=your-secret-key-change-this-in-production
```

### 3. Frontend Setup

```bash
cd ../frontend
npm install
```

## Running the Application

### Start MongoDB

Make sure MongoDB is running on your system. If using MongoDB locally:

```bash
mongod
```

Or use MongoDB Atlas connection string in the `.env` file.

### Start Backend Server

```bash
cd backend
npm run dev
```

The backend server will run on `http://localhost:5000`

### Start Frontend Development Server

In a new terminal:

```bash
cd frontend
npm run dev
```

The frontend will run on `http://localhost:3000`

## Usage

1. **Register/Login**: Create an account or login with existing credentials
2. **Browse Equipment**: View all available equipment with search and filter options
3. **Request Equipment**: Students can request to borrow equipment
4. **Manage Requests**: Staff/Admin can approve, reject, issue, and mark returns
5. **Manage Equipment**: Admins can add, edit, or delete equipment

## User Roles

- **Student**: Can browse equipment and make borrow requests
- **Staff**: Can approve/reject requests, issue equipment, and mark returns
- **Admin**: Full access including equipment management

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile (protected)

### Equipment
- `GET /api/equipment` - Get all equipment
- `GET /api/equipment/search` - Search equipment
- `GET /api/equipment/:id` - Get equipment by ID
- `POST /api/equipment` - Create equipment (admin only)
- `PUT /api/equipment/:id` - Update equipment (admin only)
- `DELETE /api/equipment/:id` - Delete equipment (admin only)

### Borrow Requests
- `POST /api/borrow` - Create borrow request (authenticated)
- `GET /api/borrow` - Get all requests (staff/admin)
- `GET /api/borrow/my-requests` - Get user's requests
- `GET /api/borrow/:id` - Get request by ID
- `PUT /api/borrow/:id/approve` - Approve request (staff/admin)
- `PUT /api/borrow/:id/reject` - Reject request (staff/admin)
- `PUT /api/borrow/:id/issue` - Issue equipment (staff/admin)
- `PUT /api/borrow/:id/return` - Mark as returned (staff/admin)

## Project Structure

```
phase2-ai-assisted/
├── backend/
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── equipmentController.js
│   │   └── borrowController.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Equipment.js
│   │   └── BorrowRequest.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── equipmentRoutes.js
│   │   └── borrowRoutes.js
│   ├── middleware/
│   │   └── auth.js
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── context/
│   │   └── App.jsx
│   └── package.json
└── README.md
```

## Notes

- Make sure to change the JWT_SECRET in production
- The application uses MongoDB for data persistence
- All API requests require authentication except registration and login
- Equipment availability is automatically managed based on borrow requests

