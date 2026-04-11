# 🌐 BlogSphere

> A full-stack blogging platform built with the MERN stack as part of my web technology project.

![BlogSphere](https://img.shields.io/badge/Stack-MERN-blue) ![React](https://img.shields.io/badge/React-18-61dafb) ![Node](https://img.shields.io/badge/Node.js-green) ![MongoDB](https://img.shields.io/badge/MongoDB-47A248)

---

## 📖 About

BlogSphere is a full-featured blogging platform where users can write, share and discover blogs. Built as my first full-stack project to learn how frontend, backend and database work together.

---

## ✨ Features

- 🔐 **Authentication** — Signup, Login, Logout with JWT
- ✍️ **Blog Management** — Create, Edit, Delete your blogs
- 📸 **Image Upload** — Drag & drop image upload via Cloudinary
- 💬 **Comments** — Comment on any blog, delete your own
- ❤️ **Likes** — Like blogs
- 🔍 **Search & Filter** — Search by title, filter by category
- 👤 **Profile Page** — View your stats and blogs
- 📊 **Dashboard** — Manage all your blogs in one place
- ⚙️ **Admin Panel** — Manage all users and blogs
- 🎨 **8 Themes** — Light, Dark, Glass, Cyberpunk, Ocean, Sunset, Forest, Bold
- 📱 **Responsive** — Works on all screen sizes

---

## 🛠️ Tech Stack

### Frontend
- React 18
- React Router v6
- Axios
- Vite
- Context API (State Management)

### Backend
- Node.js
- Express.js
- JWT Authentication
- bcryptjs

### Database
- MongoDB
- Mongoose

### Other
- Cloudinary (Image Upload)
- Nodemon (Development)

---

## 📁 Project Structure

```
blogsphere/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   └── blogController.js
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── models/
│   │   ├── User.js
│   │   └── Blog.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── blogRoutes.js
│   │   └── adminRoutes.js
│   ├── .env
│   ├── package.json
│   └── server.js
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── Navbar.jsx
    │   │   ├── BlogCard.jsx
    │   │   └── Footer.jsx
    │   ├── Context/
    │   │   └── BlogContext.jsx
    │   ├── pages/
    │   │   ├── Home.jsx
    │   │   ├── SingleBlog.jsx
    │   │   ├── Dashboard.jsx
    │   │   ├── CreateBlog.jsx
    │   │   ├── Profile.jsx
    │   │   ├── AdminPanel.jsx
    │   │   ├── About.jsx
    │   │   ├── Login.jsx
    │   │   └── Signup.jsx
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── index.css
    ├── index.html
    └── package.json
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js installed
- MongoDB installed
- Git installed

### Installation

**1. Clone the repository**
```bash
git clone https://github.com/yourusername/blogsphere.git
cd blogsphere
```

**2. Setup Backend**
```bash
cd backend
npm install
```

Create `.env` file in backend folder:
```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/blogsphere
JWT_SECRET=your_secret_key
```

**3. Setup Frontend**
```bash
cd frontend
npm install
```

### Running the App

Open 3 terminals:

**Terminal 1 — Start MongoDB**
```bash
mongod
```

**Terminal 2 — Start Backend**
```bash
cd backend
npm run dev
```

**Terminal 3 — Start Frontend**
```bash
cd frontend
npm run dev
```

Open browser and go to: `http://localhost:5173`

---

## 🔑 Admin Access

To get admin access:
1. Signup with username exactly: `admin`
2. Admin panel will be automatically assigned
3. Access admin panel from navbar ⚙️

---

## 📡 API Endpoints

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/signup` | Register new user |
| POST | `/api/auth/login` | Login user |
| GET | `/api/auth/me` | Get current user |

### Blogs
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/blogs` | Get all blogs |
| POST | `/api/blogs` | Create blog |
| GET | `/api/blogs/:id` | Get single blog |
| PUT | `/api/blogs/:id` | Update blog |
| DELETE | `/api/blogs/:id` | Delete blog |
| PUT | `/api/blogs/like/:id` | Like a blog |
| POST | `/api/blogs/:id/comments` | Add comment |
| DELETE | `/api/blogs/:blogId/comments/:commentId` | Delete comment |

### Admin
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/admin/stats` | Get platform stats |
| GET | `/api/admin/users` | Get all users |
| GET | `/api/admin/blogs` | Get all blogs |
| DELETE | `/api/admin/users/:id` | Delete user |
| DELETE | `/api/admin/blogs/:id` | Delete blog |

---

## 🎨 Themes

BlogSphere comes with 8 built-in themes that can be switched by clicking the theme button in the navbar:

| Theme | Style |
|-------|-------|
| ☀️ Light | Clean white minimal |
| 🌙 Dark | Sleek dark mode |
| 💜 Glass | Purple glassmorphism |
| ⚡ Cyber | Neon cyberpunk |
| 🌊 Ocean | Blue ocean gradient |
| 🌅 Sunset | Warm sunset colors |
| 🌿 Forest | Nature green |
| 🎨 Bold | Neobrutalism style |

---

## 🔒 Security Features

- Passwords hashed with bcrypt (10 salt rounds)
- JWT tokens with 7 day expiry
- Protected API routes with auth middleware
- Admin routes with admin check middleware
- Email validation on frontend and backend
- CORS configured for specific origins
- Only blog authors can edit/delete their blogs

---

## 📸 Screenshots

> Add screenshots of your project here

---

## 🙏 Acknowledgements

- Built as a Web Technology project
- Learned MERN stack development through this project
- Thanks to all the open source libraries used

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

Made with ❤️ by Khushupadhyay