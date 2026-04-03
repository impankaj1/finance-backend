# 💰 Finance Data Processing & Access Control Backend

A scalable and well-structured backend system built using **Node.js, Express, TypeScript, and MongoDB** to manage financial records with role-based access control and dashboard analytics.

---

## 🚀 Features

### 🔐 Authentication & Authorization

- JWT-based authentication
- Secure password hashing using bcrypt
- Role-Based Access Control (RBAC)
  - **Viewer** → Read-only access
  - **Analyst** → Access dashboard insights
  - **Admin** → Full control (users + records)

--- git push --set-upstream origin main

### 👤 User Management

- Create and manage users
- Assign roles (viewer, analyst, admin)
- Activate/deactivate users

---

### 💰 Financial Records

- Create, update, delete records
- Filter records by:
  - Type (income/expense)
  - Category
  - Date range

- Pagination support

---

### 📊 Dashboard APIs

- Total income & expenses
- Net balance
- Category-wise breakdown
- Monthly trends (income vs expense)
- Recent activity

---

### ✅ Validation & Error Handling

- Request validation using **Zod**
- Structured error responses
- Clean and consistent API design

---

### ⚙️ Additional Enhancements

- Pagination support
- Modular architecture (controllers, services, models)
- Middleware-based RBAC
- Environment-based configuration

---

## 🏗️ Tech Stack

- **Backend**: Node.js, Express.js
- **Language**: TypeScript
- **Database**: MongoDB (Mongoose)
- **Validation**: Zod
- **Authentication**: JWT
- **Password Hashing**: bcrypt

---

## 📁 Project Structure

```
src/
 ├── config/
 ├── controllers/
 ├── services/
 ├── models/
 ├── routes/
 ├── middlewares/
 ├── validators/
 ├── utils/
 ├── types/
 ├── app.ts
 └── server.ts
```

---

## ⚙️ Setup Instructions

### 1️⃣ Clone the repository

```
git clone https://github.com/impankaj1/finance-backend
cd finance-backend
```

---

### 2️⃣ Install dependencies

```
npm install
```

---

### 3️⃣ Setup environment variables

Create a `.env` file:

```
PORT=5000
MONGO_URI=your_mongodb_uri
JWT_SECRET=your_secret_key
```

---

### 4️⃣ Run the project

#### Development

```
npm run dev
```

#### Production

```
npm run build
npm start
```

---

## 🔑 API Endpoints

### Auth

- `POST /api/auth/register`
- `POST /api/auth/login`

---

### Records

- `GET /api/records`
- `POST /api/records`
- `PATCH /api/records/:id`
- `DELETE /api/records/:id`

---

### Dashboard

- `GET /api/dashboard/summary`
- `GET /api/dashboard/category`
- `GET /api/dashboard/trends`
- `GET /api/dashboard/recent`

---

## 🔐 Access Control

| Role    | Permissions              |
| ------- | ------------------------ |
| Viewer  | Read-only access         |
| Analyst | View records + dashboard |
| Admin   | Full access              |

---

## 📊 Sample Response

### Dashboard Summary

```json
{
  "totalIncome": 50000,
  "totalExpense": 20000,
  "netBalance": 30000
}
```

---

## 📬 Postman Collection

A Postman collection is included for easy API testing.

Steps:

1. Import the collection
2. Set environment variables:
   - `BASE_URL`
   - `TOKEN`

3. Use login API to generate token

---

## 🚀 Deployment

This project can be deployed on platforms like **Render** or **Railway**.

### Required Environment Variables:

- `MONGO_URI`
- `JWT_SECRET`
- `PORT`

---

## 🧠 Design Decisions

- **MongoDB** chosen for flexible schema and fast development
- **Service layer pattern** used for separation of concerns
- **Middleware-based RBAC** for scalable access control
- **Zod validation** for type safety and cleaner code
- **Aggregation pipelines** used for efficient analytics

---

## ⚠️ Assumptions

- Authentication is handled via JWT (no refresh tokens for simplicity)
- All financial records are stored in a single collection
- Role permissions are fixed (viewer, analyst, admin)

---

## 🔮 Future Improvements

- Refresh token implementation
- Rate limiting
- API documentation with Swagger
- Unit & integration tests
- Multi-user data isolation
- Soft delete functionality

---

## 👨‍💻 Author

Pankaj Singh

---

## 📌 Note

This project is built as part of a backend engineering assignment to demonstrate:

- Backend architecture
- API design
- Data modeling
- Access control
- Aggregation logic

---
