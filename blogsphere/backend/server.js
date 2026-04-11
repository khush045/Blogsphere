import express from "express"
import cors from "cors"
import dotenv from "dotenv"
import connectDB from "./config/db.js"
import blogRoutes from "./routes/blogRoutes.js"
import authRoutes from "./routes/authRoutes.js"
import adminRoutes from "./routes/adminRoutes.js"

dotenv.config()

const app = express()
connectDB()

app.use(cors({
  origin: function(origin, callback) {
    const allowed = [
      "http://localhost:5173",
      "http://localhost:5174",
      "http://localhost:3000",
    ]
    // Allow Vercel deployments and no-origin requests
    if (!origin || allowed.includes(origin) || origin.endsWith(".vercel.app")) {
      callback(null, true)
    } else {
      callback(new Error("Not allowed by CORS"))
    }
  },
  credentials: true
}))
app.use(express.json())

app.use("/api/blogs", blogRoutes)
app.use("/api/auth", authRoutes)
app.use("/api/admin", adminRoutes)

app.get("/", (req, res) => res.send("BlogSphere API Running ✅"))

const PORT = process.env.PORT || 5000
app.listen(PORT, () => console.log(`Server running on port ${PORT}`))
