# 📝 TodoFlow: Full Stack Todo Application

> A clean and efficient full stack task management system with real-time updates and persistent storage.

TodoFlow is a modern full stack web application that helps users manage their daily tasks efficiently. It integrates a responsive frontend with a robust backend and MongoDB database to deliver a seamless and interactive experience.

---

## 🌟 What makes it special?

* **Full Stack Integration** – Smooth connection between frontend and backend
* **Persistent Storage** – Tasks stored in MongoDB (no data loss on refresh)
* **Interactive UI** – Minimal, clean, and user-friendly design
* **Progress Tracking** – Visual completion indicator
* **Dark Mode Support** – Better user experience
* **Real-time Updates** – Instant UI updates without reload

---

## 🖥 System Overview & Screenshots

### 🎨 User Interface

| Light Mode                           | Dark Mode                          |
| ------------------------------------ | ---------------------------------- |
| ![Light Mode](Screenshots/light.png) | ![Dark Mode](Screenshots/dark.png) |

---

### ⚙️ Working Application

| Application Preview                 |
| ----------------------------------- |
| ![Working](Screenshots/working.png) |

---

## 📂 Project Structure

```
to_do_app/
├── backend/                # Backend (Node.js + Express)
│   ├── node_modules/
│   ├── .env.example       # Environment variables template
│   ├── package.json       # Dependencies & scripts
│   ├── package-lock.json
│   ├── server.js          # Main server & API routes
│
├── frontend/              # Frontend (HTML, CSS, JS)
│   ├── index.html         # UI structure
│   ├── style.css          # Styling
│   ├── script.js          # Logic & API calls
│
├── Screenshots/           # Project screenshots
│   ├── light.png
│   ├── dark.png
│   ├── working.png
│
└── README.md
```

---

## 🛠 Tech Stack

### 🔹 Frontend

* HTML5
* CSS3
* JavaScript (Vanilla)

### 🔹 Backend

* Node.js
* Express.js

### 🔹 Database

* MongoDB (Mongoose)

### 🔹 Architecture

* REST API (Client-Server Model)

---

## 🔬 System Working

### 📌 Core Functionalities

* **Add Task** → Store in database
* **View Tasks** → Fetch from backend
* **Complete Task** → Toggle status
* **Delete Task** → Remove permanently

---

### 🔄 Data Flow

Frontend → Express API → MongoDB → Express API → Frontend

---

## 🚀 Features

* Add tasks instantly
* Delete tasks easily
* Mark tasks as completed
* Progress bar for tracking
* Clean and responsive UI
* Dark / Light mode toggle

---

## 📥 Installation & Setup

### 1️⃣ Clone Repository

```bash
git clone https://github.com/your-username/todo-app.git
cd todo-app
```

---

### 2️⃣ Backend Setup

```bash
cd backend
npm install
node server.js
```

Server will run on:

```
http://localhost:5000
```

---

### 3️⃣ Frontend Setup

Open this file in browser:

```
frontend/index.html
```

OR use **Live Server (VS Code)**

---

## 🔗 API Endpoints

| Method | Endpoint   | Description       |
| ------ | ---------- | ----------------- |
| GET    | /todos     | Fetch all tasks   |
| POST   | /todos     | Add new task      |
| PUT    | /todos/:id | Toggle completion |
| DELETE | /todos/:id | Delete task       |

---

## 👩‍💻 Developed By

**Mrunmai Tippat**
B.Tech CSE Student

🔗 GitHub: https://github.com/Mrunmai04
🔗 Project Repo: https://github.com/Mrunmai04/todo-flow-fullstack

---

## 🎯 Future Enhancements

* [ ] User Authentication (Login/Signup)
* [ ] Edit Task Feature
* [ ] Due Dates & Reminders
* [ ] Cloud Deployment (Render / Vercel)
* [ ] React Frontend Upgrade

---

## 📌 Conclusion

This project demonstrates a complete full stack CRUD application with frontend-backend integration, database persistence, and a modern UI. It serves as a strong foundation for real-world applications and technical interviews.

---

