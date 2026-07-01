# Task Tracker Web Application (MERN Stack)

A responsive, full-stack Task Management application built as part of the technical assessment for the **Full Stack Developer Intern** position at **COLL-EDGE CONNECT**. 

This project demonstrates a complete implementation of RESTful APIs, database management, form validation, and dynamic UI updates without page refreshes.

##  Live Links
- **Deployed Frontend:** [Insert your Vercel/Netlify URL here]
- **Deployed Backend API:** [Insert your Render/Railway URL here]

---

## Tech Stack

- **Frontend:** React.js (Vite), Axios, JavaScript
- **Backend:** Node.js, Express.js
- **Database:** MongoDB Atlas (Cloud Database)
- **Deployment:** Vercel (Frontend), Render (Backend)

---

## Features

### Mandatory Requirements Implemented:
* **Full CRUD Functionality:** Seamlessly Create, View, Update, and Delete tasks.
* **Robust Form Validation:** Client-side checks to prevent empty submissions or malformed data.
* **RESTful API Architecture:** Clean separation of concerns with standard HTTP methods (`GET`, `POST`, `PUT`, `DELETE`).
* **MongoDB Integration:** Persistent data storage utilizing Mongoose schemas with built-in data integrity.
* **Dynamic UI Updates:** State is managed effectively so that the interface reflects data changes immediately without forcing a page reload.
* **Responsive Layout:** Clean, accessible user interface optimized for both desktop and mobile viewports.

### Bonus Features Included:
* **Client-Side Filtering:** Quick filter toggles to instantly sort tasks by status (`All`, `Pending`, `Completed`) using local array optimization to avoid redundant API overhead.
* **Environment Variable Protection:** Sensitive configuration targets like database URI strings and ports are managed strictly through secured `.env` files.

---

## 📂 Project Structure

```text
task-tracker-app/
│
├── backend/
│   ├── config/
│   │   └── db.js            # MongoDB Atlas connection setup
│   ├── models/
│   │   └── Task.js          # Mongoose Schema for Tasks
│   ├── routes/
│   │   └── taskRoutes.js    # Express REST API routes for CRUD
│   ├── .env                 # Local environment variables
│   └── server.js            # Entry point for backend server
│
└── Front-end/
    ├── src/
    │   ├── components/
    │   │   ├── TaskForm.jsx # Form component for task creation/editing
    │   │   └── TaskItem.jsx # Interactive task card UI item
    │   ├── App.jsx          # Core state engine & API handling
    │   └── main.jsx         # App mounting point