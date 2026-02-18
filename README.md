# final-full-stack # 📌 Task Management App (Node.js + MongoDB + JWT)

A multi-user Task Management Web Application built using **Node.js, Express, MongoDB, EJS and JWT Authentication**.
The system allows users to create and manage personal tasks, while an admin can manage tasks of all users.

---

## 🚀 Features

* User Registration & Login
* Password Hashing using **bcrypt**
* JWT Authentication
* JWT stored in **Cookies**
* Logout functionality
* Role-Based Access Control (Admin / User)
* Multi-User Support
* Protected Routes (Middleware)
* CRUD Operations for Tasks
* MongoDB Database Integration
* Populate() to fetch task owner details
* Dynamic Navbar based on user role
* Minimalist UI using EJS Templates

---

## 🧠 Tech Stack

| Technology    | Purpose           |
| ------------- | ----------------- |
| Node.js       | Backend Runtime   |
| Express.js    | Web Framework     |
| MongoDB       | Database          |
| Mongoose      | ODM               |
| EJS           | Templating Engine |
| JWT           | Authentication    |
| Cookie-Parser | Cookie Handling   |
| bcryptjs      | Password Hashing  |
| Body-Parser   | Form Data Parsing |

---

## 📂 Project Structure

```
task-manager
│
├── models
│   ├── User.js
│   ├── Task.js
│   └── Category.js
│
├── controllers
│   ├── authController.js
│   └── taskController.js
│
├── middleware
│   └── authMiddleware.js
│
├── routes
│   ├── authRoutes.js
│   └── taskRoutes.js
│
├── views
│   ├── partials/navbar.ejs
│   ├── login.ejs
│   ├── register.ejs
│   ├── taskList.ejs
│   ├── taskForm.ejs
│   └── taskItem.ejs
│
├── public/css/style.css
├── app.js
└── README.md
```

---

## ⚙️ Installation & Setup

### 1️⃣ Clone / Download Project

```
git clone <your-repository-link>
cd task-manager
```

### 2️⃣ Install Dependencies

```
npm install
```

### 3️⃣ Start MongoDB

Make sure MongoDB is running locally on:

```
mongodb://127.0.0.1:27017
```

### 4️⃣ Run the Server

```
npx nodemon app.js
```

Server will start on:

```
http://localhost:3000
```

---

## 🔐 Authentication Flow

1. User registers account
2. Password is hashed using bcrypt
3. User logs in
4. Server generates **JWT Token**
5. Token is stored in browser cookies
6. Middleware verifies token on every protected request
7. User can access tasks only if authenticated

---

## 👥 Role Based Access

### Normal User

* Can add tasks
* Can view own tasks
* Can delete own tasks only

### Admin

* Can view all users' tasks
* Can delete any task
* Full system access

---

## 🗄️ Database Models

### User

* username
* password (hashed)
* role (admin/user)
* tasks (reference)

### Task

* title
* description
* owner (User reference)
* category (Category reference)

### Category

* name

---

## 🔗 Important Routes

| Route             | Method   | Description       |
| ----------------- | -------- | ----------------- |
| /register         | GET/POST | User Registration |
| /login            | GET/POST | User Login        |
| /logout           | GET      | Logout User       |
| /tasks            | GET      | View Tasks        |
| /tasks/add        | POST     | Add Task          |
| /tasks/delete/:id | GET      | Delete Task       |

---

## 🛡️ Security Features

* Password hashing (bcrypt)
* JWT authentication
* Cookie based session
* Protected routes using middleware
* Role-based authorization

---

## 📸 Expected Output

* Register → Login → Dashboard
* Users see only their tasks
* Admin sees all tasks
* Logout redirects to login page
* Unauthorized access redirects to login

---

## 👨‍💻 Author

**Name:** (Write Your Name Here)
**Course:** Node.js Practical
**Subject:** Web Development / Full Stack Development

---

## 📚 Conclusion

This project demonstrates implementation of authentication, authorization, middleware protection, and multi-user database handling using Node.js and MongoDB. It follows MVC structure and basic web security practices.
