# 🏥 Hospital Management System (Basic Version)

A database-driven web application designed to manage hospital operations efficiently. It allows users to store patient details, manage doctor information, and schedule appointments using a simple and user-friendly interface.

---

## 📌 Project Overview

This project is developed as part of a **DBMS mini project** using **MongoDB, Node.js, and Express.js**.

---

## 🎯 Features

* 🧾 Add and manage patient records
* 👨‍⚕️ Add and manage doctor details
* 📅 Book and track appointments
* 🔄 Perform CRUD operations (Create, read_file, Update, Delete)
* 🌐 Simple and responsive user interface

---

## 🛠️ Tech Stack

| Layer    | Technology Used       |
| -------- | --------------------- |
| Frontend | HTML, CSS, JavaScript |
| Backend  | Node.js, Express.js   |
| Database | MongoDB (Mongoose)    |
| Tools    | VS Code, Postman      |

---

## 📂 Project Structure

```
hospital-management/
│
├── backend/
│   ├── models/
│   │   ├── Patient.js
│   │   ├── Doctor.js
│   │   └── Appointment.js
│   │
│   ├── routes/
│   │   ├── patientRoutes.js
│   │   ├── doctorRoutes.js
│   │   └── appointmentRoutes.js
│   │
│   └── server.js
│
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── package.json
└── README.md
```

---

## ⚙️ Installation & Setup

### 1️⃣ Install Dependencies

```bash
npm install
```

### 2️⃣ Start MongoDB

Make sure MongoDB is running locally:

```
mongodb://127.0.0.1:27017/hospitalDB
```

### 3️⃣ Run Backend Server

```bash
npm run dev
```

or

```bash
npx nodemon backend/server.js
```

Server will run on:

```
http://localhost:5000
```

### 4️⃣ Run Frontend

Open:

```
frontend/index.html
```

in your browser, or simply navigate to `http://localhost:5000` after starting the server.

---

## 🔌 API Endpoints

### Patients

| Method | Endpoint         | Description        |
| ------ | ---------------- | ------------------ |
| POST   | /api/patients   | Add new patient    |
| GET    | /api/patients   | Get all patients   |
| GET    | /api/patients/:id | Get single patient |
| PUT    | /api/patients/:id | Update patient     |
| DELETE | /api/patients/:id | Delete patient     |

### Doctors

| Method | Endpoint        | Description       |
| ------ | --------------- | ------------------ |
| POST   | /api/doctors    | Add new doctor     |
| GET    | /api/doctors    | Get all doctors    |
| GET    | /api/doctors/:id | Get single doctor  |
| PUT    | /api/doctors/:id | Update doctor      |
| DELETE | /api/doctors/:id | Delete doctor      |

### Appointments

| Method | Endpoint               | Description            |
| ------ | ---------------------- | ---------------------- |
| POST   | /api/appointments      | Book new appointment   |
| GET    | /api/appointments      | Get all appointments   |
| GET    | /api/appointments/:id  | Get single appointment |
| PUT    | /api/appointments/:id  | Update appointment     |
| DELETE | /api/appointments/:id  | Delete appointment     |

---

## 🗄️ Database Schema

### Patients

| Field     | Type   | Required | Description        |
| --------- | ------ | -------- | ------------------ |
| name      | String | Yes      | Patient's name    |
| age       | Number | Yes      | Patient's age     |
| gender    | String | Yes      | Male/Female/Other |
| phone     | String | Yes      | Contact number    |
| address   | String | Yes      | Home address      |

### Doctors

| Field            | Type   | Required | Description             |
| ---------------- | ------ | -------- | ----------------------- |
| name             | String | Yes      | Doctor's name          |
| specialization   | String | Yes      | Area of expertise      |
| phone            | String | Yes      | Contact number         |

### Appointments

| Field      | Type         | Required | Description              |
| ---------- | ------------ | -------- | ------------------------ |
| patientId  | ObjectId     | Yes      | Reference to Patient     |
| doctorId   | ObjectId     | Yes      | Reference to Doctor      |
| date       | Date         | Yes      | Appointment date         |
| time       | String       | Yes      | Appointment time        |
| status     | String       | Yes      | Scheduled/Completed/Cancelled |

---

## 🚀 Future Enhancements

* 🔐 Authentication system (Login/Register)
* 📊 Admin dashboard
* 📱 Mobile-friendly UI
* 📄 Report generation
* 🔍 Search & filter functionality

---

## 📚 Learning Outcomes

* Understanding of **DBMS concepts using MongoDB**
* Building REST APIs with **Express.js**
* Frontend-backend integration
* CRUD operations implementation

---

## 👨‍💻 Author

**Kanai Das**
B.Tech Student, East Point Institute of Technology

---

## 📜 License

This project is for academic purposes only.