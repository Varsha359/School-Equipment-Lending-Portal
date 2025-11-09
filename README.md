# 🏫 School Equipment Lending Portal

### 📘 Full Stack Web Application

A web-based platform that helps schools manage and track the borrowing, approval, and return of shared equipment such as sports kits, lab instruments, musical instruments, cameras, and project materials.
The portal streamlines the lending process, reducing manual effort and ensuring accountability.

---

## 🚀 Demo & Resources

🔗 **Live Demo (Video):** [Watch Here](https://drive.google.com/file/d/14LBIaA4QpGJty9AU-lKVMqh8GJO46_DN/view?usp=drive_link)
💻 **GitHub Repository:** [School Equipment Lending Portal](https://github.com/Varsha359/School-Equipment-Lending-Portal)
📄 **API Documentation:** [View API Docs](https://drive.google.com/file/d/1ZKZC_bA9e9zYqaIlHJ9HpG4iin)

---

## 🧩 Features

### 👨‍🎓 For Students

* Browse available equipment.
* Submit borrow requests.
* Track request status and return items easily.

### 👩‍🏫 For Staff

* Approve or reject borrow requests.
* Mark items as returned or available again.
* View borrowing history.

### 🛠️ For Admin

* Manage users (students, staff, admins).
* Add, update, or remove equipment.
* Monitor all borrow requests and reports.

---

## 🏗️ System Architecture

```
Frontend (React + Vite + Tailwind)
        ↓
Backend (Node.js + Express)
        ↓
Database (MongoDB with Mongoose ODM)
```

### 📚 Tech Stack

| Layer              | Technology Used                                   |
| ------------------ | ------------------------------------------------- |
| Frontend           | React, Vite, Tailwind CSS, Axios, React Hot Toast |
| Backend            | Node.js, Express.js, JWT Authentication, bcrypt   |
| Database           | MongoDB, Mongoose                                 |
| Tools              | Postman, Git, Web Storm                         |

---

## 🧱 Backend Folder Hierarchy

```
backend/
│
├── models/
│   ├── user.js
│   ├── equipment.js
│   └── borrowRequest.js
│
├── routes/
│   ├── userRoutes.js
│   ├── equipmentRoutes.js
│   └── borrowRequestRoutes.js
│
├── controllers/
│   ├── userController.js
│   ├── equipmentController.js
│   └── borrowRequestController.js
│
├── middleware/
│   ├── authMiddleware.js
│
├── config/
│   └── db.js
│
├── server.js
└── package.json
```

---

## 💻 Frontend Folder Hierarchy

```
frontend/
│
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── EquipmentList.jsx
│   │   ├── EquipmentSearch.jsx
│   │   ├── EquipmentFilter.jsx
│   │   └── CreateEquipmentModal.jsx
│   │
│   ├── pages/
│   │   ├── LoginPage.jsx
│   │   ├── SignupPage.jsx
│   │   └── EquipmentDashboard.jsx
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
└── package.json
```

---

## 🧠 API Endpoints Overview

| Method | Endpoint                   | Description                    |
| ------ | -------------------------- | ------------------------------ |
| POST   | `/api/auth/signup`        | Register new user              |
| POST   | `/api/auth/login`         | Login and receive JWT          |
| GET    | `/api/equipment/`           | Get all equipment              |
| POST   | `/api/equipment/`           | Add new equipment (Admin only) |
| PATCH   | `/api/equipment/:id`           | Edit equipment (Admin only) |
| POST   | `/api/borrow/`              | Request to borrow equipment    |
| PATCH    | `/api/borrow/:id/status`       | Approve/Reject request         |
| PATCH    | `/api/borrow/:id/return` | Mark item as returned          |

> Detailed request/response samples available in the [API Documentation](https://drive.google.com/file/d/1ZKZC_bA9e9zYqaIlHJ9HpG4iin).

---

## 🗄️ Database Schema Overview

### **User**

```js
{
  name: String,
  email: String,
  password: String,
  role: "student" | "staff" | "admin"
}
```

### **Equipment**

```js
{
  name: String,
  category: "Sports"| "Lab"| "Music"| "Electronics"|"Project"|"Other"
  quantity: Number,
  available: Number,
  condition: "New" | "Good" | "Fair" | "Poor"
}
```

### **BorrowRequest**

```js
{
  userId: ObjectId,
  equipmentId: ObjectId,
  status: "Pending" | "Approved" | "Rejected" | "Returned",
  requestDate: Date,
  returnDate: Date
}
```

---

## ⚙️ Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Varsha359/School-Equipment-Lending-Portal.git
cd School-Equipment-Lending-Portal
```

### 2. Backend Setup

```bash
cd backend
npm install
npm run dev
```

### 3. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

### 4. Environment Variables (`.env`)

```
MONGO_URI = your_mongodb_connection_string
PORT = 5000
```

---

## 🧪 Demonstration Workflow

1. **Login / Signup:**

   * Users can register as Student, Staff, or Admin.
2. **Borrow Equipment:**

   * Students request items from the catalog.
3. **Approval Process:**

   * Staff/Admin can approve or reject requests.
4. **Return Items:**

   * Items are marked as returned and updated in inventory.
5. **Admin Dashboard:**

   * Manage users, items, and view request statistics.

---

## 🏆 Deliverables

* ✅ Source Code (Frontend + Backend)
* ✅ API Documentation
* ✅ Database Schema Diagram
* ✅ System Architecture & Component Hierarchy
* ✅ Video Demonstration (Manual + AI-Assisted Versions)

---

## 👩‍💻 Author

**Varsha Gajula**
Backend Developer | M.Tech in Software Engineering
🌐 [GitHub](https://github.com/Varsha359)

---

## ⭐ Acknowledgements

* React + Vite Documentation
* Node.js and Express Documentation
* MongoDB Developer Resources
* FSAD Assignment Bits Pilani (2024tm93599)
