# Doctor Tracker API

A professional RESTful backend API for a Doctor Tracker application, built with **Node.js, Express, TypeScript, MongoDB, and Mongoose**.

The API provides secure admin authentication, doctor and patient management, request validation, pagination, searching/filtering, and MongoDB-powered dashboard analytics.

---

## 🚀 Elevator Pitch

Doctor Tracker API is a scalable backend service designed to manage doctors, patients, and healthcare-related tracking data. The application follows a clean MVC-style architecture and provides:

- 🔐 JWT-based Admin Authentication
- 🛡️ Protected API routes
- ✅ Strict request validation with Zod
- 👨‍⚕️ Doctor management
- 🧑‍⚕️ Patient management
- 🔎 Search and filtering
- 📄 Pagination
- 📊 Dashboard analytics using MongoDB Aggregation Pipelines
- ⚡ Mongoose indexes for optimized database queries
- 🧯 Centralized error handling

---

## ✨ Key Features

### 🔐 Authentication & Authorization

- Admin registration
- Admin login
- JWT token generation
- Protected routes using Bearer Token authentication
- Password hashing using bcryptjs

### 👨‍⚕️ Doctor Management

- Create doctors
- Get all doctors
- Search doctors by name/specialization
- Filter doctors by hospital/date
- Pagination
- View patients assigned to a doctor
- Add patients directly under a doctor
- Delete patients from a doctor

### 🧑‍⚕️ Patient Management

- Get all patients
- Search patients by name
- Filter patients by condition
- Filter patients by registration date
- Pagination
- Update patient information
- Delete patients

### 📊 Dashboard Analytics

MongoDB Aggregation Pipelines are used to generate dashboard-ready statistics:

- Total number of doctors
- Total number of patients
- Patient count per doctor
- Patient registration statistics grouped by date

These results can be consumed directly by frontend chart libraries such as Recharts, Chart.js, etc.

### ✅ Request Validation

The API uses **Zod** for strict request validation. Validation is applied to:

- Request body
- Query parameters
- Route parameters

Invalid requests are rejected before reaching the controller/business logic.

### ⚡ Database Performance

Mongoose indexes are used for frequently queried fields.

```
Doctor
├── name
├── specialization
└── name + specialization

Patient
├── doctorId
├── name
└── date
```

These indexes help MongoDB locate frequently searched/filtered documents more efficiently.

---

## 🛠️ Tech Stack

| Technology  | Purpose                       |
| ----------- | ----------------------------- |
| Node.js     | JavaScript runtime            |
| Express.js  | REST API framework            |
| TypeScript  | Static typing                 |
| MongoDB     | NoSQL database                |
| Mongoose    | MongoDB ODM                   |
| Zod         | Request validation            |
| JWT         | Authentication                |
| bcryptjs    | Password hashing              |
| dotenv      | Environment variables         |
| cors        | Cross-Origin Resource Sharing |
| ts-node-dev | Development server            |

---

## 🏗️ Architecture

The project follows a clean MVC-inspired architecture with dedicated validation, middleware, routing, and utility layers.

```
src/
│
├── controllers/
│   ├── authController.ts
│   ├── doctorController.ts
│   ├── patientController.ts
│   └── statsController.ts
│
├── middleware/
│   ├── authMiddleware.ts
│   ├── errorMiddleware.ts
│   └── validateMiddleware.ts
│
├── models/
│   ├── userModel.ts
│   ├── doctorModel.ts
│   └── patientModel.ts
│
├── routes/
│   ├── authRoutes.ts
│   ├── doctorRoutes.ts
│   ├── patientRoutes.ts
│   └── statsRoutes.ts
│
├── utils/
│   ├── appError.ts
│   └── catchAsync.ts
│
├── validations/
│   ├── authValidation.ts
│   ├── doctorValidation.ts
│   └── patientValidation.ts
│
├── app.ts
└── server.ts
```

### Request Flow

```
Client
  │
  ▼
Express Router
  │
  ▼
Authentication Middleware
  │
  ▼
Zod Validation
  │
  ▼
Controller
  │
  ▼
Mongoose
  │
  ▼
MongoDB
  │
  ▼
Response
```

Errors are handled centrally:

```
Controller
    │
    ▼
catchAsync
    │
    ▼
errorMiddleware
    │
    ▼
Consistent JSON Error Response
```

---

## ⚙️ Setup & Installation

### 1. Clone the Repository

```bash
git clone <your-repository-url>
cd doctor-tracker-backend
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env` file in the project root:

```
PORT=5000
MONGO_URI=mongodb://localhost:27017/doctor_tracker
JWT_SECRET=your_super_secret_jwt_key
JWT_EXPIRES_IN=7d
```

#### `.env.example`

For GitHub, commit `.env.example`, but never commit your real `.env` file.

```
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
JWT_EXPIRES_IN=7d
```

Add `.env` to `.gitignore`:

```
node_modules/
dist/
.env
```

---

## ▶️ Running the Application

### Development

```bash
npm run dev
```

The API will normally be available at:

```
http://localhost:5000
```

Base API URL:

```
http://localhost:5000/api/v1
```

### Production Build

Compile TypeScript:

```bash
npm run build
```

Start the compiled application:

```bash
npm start
```

---

## 📡 API Endpoints

Base URL: `/api/v1`

### 🔐 Authentication

| Method | Endpoint         | Auth | Description                 |
| ------ | ---------------- | ---- | --------------------------- |
| POST   | `/auth/register` | ❌   | Register admin              |
| POST   | `/auth/login`    | ❌   | Login admin and receive JWT |

**Register**

```
POST /api/v1/auth/register
```

```json
{
  "name": "Admin User",
  "email": "admin@example.com",
  "password": "Admin@123"
}
```

**Login**

```
POST /api/v1/auth/login
```

```json
{
  "email": "admin@example.com",
  "password": "Admin@123"
}
```

### 👨‍⚕️ Doctor Endpoints

All Doctor endpoints require authentication.

| Method | Endpoint                                 | Description                               |
| ------ | ---------------------------------------- | ----------------------------------------- |
| POST   | `/doctors`                               | Create a doctor                           |
| GET    | `/doctors`                               | Get doctors with search/filter/pagination |
| GET    | `/doctors/:doctorId/patients`            | Get patients of a doctor                  |
| POST   | `/doctors/:doctorId/patients`            | Add patient to a doctor                   |
| DELETE | `/doctors/:doctorId/patients/:patientId` | Remove patient from doctor                |

**Create Doctor**

```
POST /api/v1/doctors
```

```json
{
  "name": "Dr. Rahim Ahmed",
  "specialization": "Cardiology",
  "hospital": "Square Hospital",
  "phone": "01712345678",
  "email": "rahim@example.com"
}
```

**Get Doctors**

```
GET /api/v1/doctors
```

Search:

```
GET /api/v1/doctors?search=Rahim
```

Hospital filter:

```
GET /api/v1/doctors?hospital=Square
```

Pagination:

```
GET /api/v1/doctors?page=1&limit=10
```

Combined:

```
GET /api/v1/doctors?search=Rahim&hospital=Square&page=1&limit=10
```

### 🧑‍⚕️ Patient Endpoints

All Patient endpoints require authentication.

| Method | Endpoint               | Description                                |
| ------ | ---------------------- | ------------------------------------------ |
| GET    | `/patients`            | Get patients with search/filter/pagination |
| PATCH  | `/patients/:patientId` | Update patient                             |
| DELETE | `/patients/:patientId` | Delete patient                             |

**Get Patients**

```
GET /api/v1/patients
```

Search:

```
GET /api/v1/patients?search=Karim
```

Condition filter:

```
GET /api/v1/patients?condition=Hypertension
```

Date filter:

```
GET /api/v1/patients?date=2026-08-13
```

Pagination:

```
GET /api/v1/patients?page=1&limit=10
```

Combined:

```
GET /api/v1/patients?search=Karim&condition=Hypertension&date=2026-08-13&page=1&limit=10
```

**Update Patient**

```
PATCH /api/v1/patients/:patientId
```

Example:

```json
{
  "age": 46,
  "condition": "Controlled Hypertension"
}
```

Only the fields that need to be updated are required.

### 📊 Dashboard Statistics

| Method | Endpoint | Auth | Description             |
| ------ | -------- | ---- | ----------------------- |
| GET    | `/stats` | ✅   | Get dashboard analytics |

```
GET /api/v1/stats
```

Example response structure:

```json
{
  "success": true,
  "data": {
    "overview": {
      "totalDoctors": 15,
      "totalPatients": 248
    },
    "patientsPerDoctor": [
      {
        "doctorId": "64abc...",
        "doctorName": "Dr. Rahim Ahmed",
        "specialization": "Cardiology",
        "patientCount": 45
      }
    ],
    "patientRegistration": [
      {
        "date": "2026-08-12",
        "patientCount": 20
      },
      {
        "date": "2026-08-13",
        "patientCount": 25
      }
    ]
  }
}
```

This structure is suitable for dashboard cards and charts.

---

## 🔑 Authentication

Protected endpoints require a JWT Bearer token.

```
Authorization: Bearer <JWT_TOKEN>
```

Example:

```
Authorization: Bearer eyJhbGciOiJIUzI1NiIs...
```

After successful login, use the returned JWT token when accessing protected resources.

---

## 🧠 Technical Decisions

### Why Zod?

Zod provides runtime validation while working naturally with TypeScript.

Without validation:

```
Client
  ↓
Invalid Request
  ↓
Controller
  ↓
Database
```

With Zod:

```
Client
  ↓
Zod Validation
  ↓
Valid Request
  ↓
Controller
  ↓
Database
```

This prevents malformed data from unnecessarily reaching the business logic or database layer.

Zod is also useful for:

- Clear validation rules
- Type inference
- Consistent validation errors
- Request body validation
- Query validation
- Parameter validation

### ⚡ Why Mongoose Indexing?

The application frequently performs queries such as:

- Search doctor by name
- Search doctor by specialization
- Filter patients by doctor
- Search patient by name
- Filter patients by date

Without indexes, MongoDB may need to scan a large portion of the collection. Indexes allow MongoDB to locate matching documents more efficiently.

For example:

```javascript
doctorSchema.index({
  name: 1,
  specialization: 1,
});
```

And:

```javascript
patientSchema.index({ doctorId: 1 });
patientSchema.index({ name: 1 });
patientSchema.index({ date: 1 });
```

Indexes should be chosen based on actual query patterns rather than indexing every field indiscriminately, because indexes also consume storage and add some write overhead.

### 📊 MongoDB Aggregation

Dashboard analytics use MongoDB aggregation pipelines instead of fetching all documents into Node.js and calculating statistics manually.

For example:

```
Patient Collection
       │
       ▼
   $group
       │
       ▼
   $lookup
       │
       ▼
   $unwind
       │
       ▼
  $project
       │
       ▼
    $sort
       │
       ▼
 Dashboard Data
```

This allows MongoDB to perform data processing close to the database.

---

## 🛡️ Error Handling

The application uses centralized error handling. Supported errors include:

- AppError
- Zod validation errors
- Mongoose validation errors
- Mongoose CastError
- MongoDB duplicate-key errors
- Unknown server errors

Example:

```json
{
  "success": false,
  "status": "fail",
  "message": "Validation failed",
  "errors": [
    {
      "field": "email",
      "message": "Invalid email address"
    }
  ]
}
```

## 🔄 Async Error Handling

Controllers use the reusable `catchAsync` utility:

```typescript
export const getPatients = catchAsync(async (req, res) => {
  // controller logic
});
```

Instead of repeating:

```typescript
try {
  // ...
} catch (error) {
  next(error);
}
```

Errors are automatically forwarded to the global error middleware.

---

## 🧪 API Testing

The API can be tested using Postman.

Recommended Postman collection structure:

```
Doctor Tracker API
│
├── 01 - Auth
│   ├── Register Admin
│   └── Login Admin
│
├── 02 - Doctors
│   ├── Create Doctor
│   ├── Get All Doctors
│   ├── Get Doctor Patients
│   ├── Add Patient To Doctor
│   └── Delete Patient From Doctor
│
├── 03 - Patients
│   ├── Get All Patients
│   ├── Update Patient
│   └── Delete Patient
│
└── 04 - Dashboard Stats
    └── Get Dashboard Stats
```

Recommended Postman environment:

```
baseUrl = http://localhost:5000/api/v1
token   = <JWT token>
```

Protected requests can then use:

```
Authorization: Bearer {{token}}
```

---

## 📁 Project Structure

```
doctor-tracker-backend/
│
├── src/
│   ├── controllers/
│   │   ├── authController.ts
│   │   ├── doctorController.ts
│   │   ├── patientController.ts
│   │   └── statsController.ts
│   │
│   ├── middleware/
│   │   ├── authMiddleware.ts
│   │   ├── errorMiddleware.ts
│   │   └── validateMiddleware.ts
│   │
│   ├── models/
│   │   ├── userModel.ts
│   │   ├── doctorModel.ts
│   │   └── patientModel.ts
│   │
│   ├── routes/
│   │   ├── authRoutes.ts
│   │   ├── doctorRoutes.ts
│   │   ├── patientRoutes.ts
│   │   └── statsRoutes.ts
│   │
│   ├── utils/
│   │   ├── appError.ts
│   │   └── catchAsync.ts
│   │
│   ├── validations/
│   │   ├── authValidation.ts
│   │   ├── doctorValidation.ts
│   │   └── patientValidation.ts
│   │
│   ├── app.ts
│   └── server.ts
│
├── .env
├── .env.example
├── .gitignore
├── package.json
├── tsconfig.json
└── README.md
```

---

## 📜 Available Scripts

```bash
# Start development server
npm run dev

# Compile TypeScript
npm run build

# Start production server
npm start
```

---

## 🚀 Future Improvements

Potential improvements for future versions include:

- Role-based authorization
- Doctor profile management
- Advanced date-range analytics
- Dashboard statistics with configurable date ranges
- Redis caching for frequently accessed statistics
- Rate limiting
- API documentation with Swagger/OpenAPI
- Automated unit and integration tests
- Docker support
- Production logging and monitoring
- Soft deletion for doctors and patients

## 👨‍💻 Author

**Doctor Tracker Backend**

Built with:

- Node.js
- Express
- TypeScript
- MongoDB
- Mongoose
- Zod
- JWT
