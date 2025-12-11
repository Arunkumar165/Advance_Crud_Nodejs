# Node.js JWT Auth + Cart API

A complete authentication system using **Node.js**, **Express**, **MongoDB**, **JWT**, **bcrypt**, and **Mongoose**, including CRUD, PATCH, login, logout, and protected cart routes.

##  Features
- User Signup / Login
- JWT Token Authentication
- Cookie-based token storage
- Protected Routes (Auth Middleware)
- Update (PUT & PATCH)
- Delete User
- Cart item add & get routes
- MongoDB Atlas connection
- Fully structured project

## 📁 Project Structure
```
project/
│── app.js
│── config/
│   └── database.js
│── middleware/
│   └── authMiddleware.js
│── models/
│   ├── login.js
│   └── cart.js
│── Routes/
│   ├── loginRoutes.js
│   └── cartRoutes.js
└── README.md
```

##  Run Project
```
npm install
node app.js
```

Server runs on **http://localhost:3002**
