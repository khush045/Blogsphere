🌐 BlogSphere
> A full-stack blogging platform where users can create, share, and explore blogs across various categories.
🔗 Live Demo: blogsphere-two.vercel.app
---
✨ Features
📝 Create & Edit Blogs — Write and publish blogs with categories and images
❤️ Like System — Like blogs you enjoy
💬 Comments — Comment on blogs and delete your own comments
🔐 Authentication — Secure signup/login with JWT
👤 User Profile & Dashboard — Manage your own blogs
⚙️ Admin Panel — Admins can manage all users and blogs
🌙 Dark Mode — Toggle between light and dark theme
📱 Responsive Design — Works on mobile and desktop
---
🛠️ Tech Stack
Frontend
⚛️ React.js (Vite)
🔀 React Router DOM
📡 Axios
Backend
🟢 Node.js
⚡ Express.js
🔑 JWT Authentication
🔒 bcryptjs
Database
🍃 MongoDB (Atlas)
🐍 Mongoose
Deployment
🔺 Frontend → Vercel
🎨 Backend → Render
☁️ Database → MongoDB Atlas
---
📁 Project Structure
```
Blogsphere/
├── backend/
│   ├── config/         # Database connection
│   ├── controllers/    # Route logic
│   ├── middleware/     # Auth middleware
│   ├── models/         # MongoDB models
│   ├── routes/         # API routes
│   └── server.js       # Entry point
└── frontend/
    ├── public/
    └── src/
        ├── components/ # Navbar, Footer, BlogCard
        ├── Context/    # Global state (BlogContext)
        ├── pages/      # Home, Login, Signup, Dashboard, etc.
        └── main.jsx
```
---
🚀 Getting Started Locally
Prerequisites
Node.js
MongoDB (local or Atlas)
Backend Setup
```bash
cd backend
npm install
# Create .env file with:
# MONGO_URI=your_mongodb_uri
# JWT_SECRET=your_secret
# PORT=5000
npm run dev
```
Frontend Setup
```bash
cd frontend
npm install
# Create .env file with:
# VITE_API_URL=http://localhost:5000
npm run dev
```
---
🔑 API Endpoints
Method	Endpoint	Description
POST	`/api/auth/signup`	Register new user
POST	`/api/auth/login`	Login user
GET	`/api/auth/me`	Get current user
GET	`/api/blogs`	Get all blogs
POST	`/api/blogs`	Create blog
PUT	`/api/blogs/:id`	Update blog
DELETE	`/api/blogs/:id`	Delete blog
PUT	`/api/blogs/like/:id`	Like a blog
POST	`/api/blogs/:id/comments`	Add comment
DELETE	`/api/blogs/:id/comments/:cid`	Delete comment
GET	`/api/admin/stats`	Admin stats
GET	`/api/admin/users`	All users
GET	`/api/admin/blogs`	All blogs
---
👨‍💻 Developer
Made with ❤️ by Khush Upadhyay
![GitHub](https://img.shields.io/badge/GitHub-khush045-black?logo=github)
---
⭐ If you like this project, give it a star!
