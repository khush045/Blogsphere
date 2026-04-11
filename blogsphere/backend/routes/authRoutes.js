import express from "express"
import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"
import User from "../models/User.js"
import auth from "../middleware/authMiddleware.js"

const router = express.Router()

// ✅ proper email validation
const isValidEmail = (email) => {
  const regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
  return regex.test(email)
}

// ─── SIGNUP ───
router.post("/signup", async (req, res) => {
  try {
    const { username, email, password } = req.body

    // validations
    if (!username || !email || !password) {
      return res.status(400).json({ message: "All fields are required" })
    }
    if (username.length < 3) {
      return res.status(400).json({ message: "Username must be at least 3 characters" })
    }
    if (!isValidEmail(email)) {
      return res.status(400).json({ message: "Please enter a valid email address" })
    }
    if (password.length < 8) {
      return res.status(400).json({ message: "Password must be at least 8 characters" })
    }

    const exists = await User.findOne({ $or: [{ email }, { username }] })
    if (exists) return res.status(400).json({ message: "Username or email already taken" })

    const hashed = await bcrypt.hash(password, 10)
    const isAdmin = username.toLowerCase() === "admin"
    await new User({ username, email, password: hashed, isAdmin }).save()

    res.status(201).json({ message: "Account created successfully" })

  } catch (err) {
    console.log(err)
    res.status(500).json({ message: "Server error" })
  }
})

// ─── LOGIN ───
router.post("/login", async (req, res) => {
  try {
    const { identifier, password } = req.body

    if (!identifier || !password) {
      return res.status(400).json({ message: "All fields are required" })
    }

    const user = await User.findOne({
      $or: [{ email: identifier }, { username: identifier }]
    })

    if (!user) return res.status(400).json({ message: "User not found" })

    const match = await bcrypt.compare(password, user.password)
    if (!match) return res.status(400).json({ message: "Wrong password" })

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "7d" })
    res.json({ token })

  } catch (err) {
    console.log(err)
    res.status(500).json({ message: "Server error" })
  }
})

// ─── GET LOGGED IN USER ───
router.get("/me", auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password")
    if (!user) return res.status(404).json({ message: "User not found" })
    res.json(user)
  } catch (err) {
    res.status(500).json({ message: "Server error" })
  }
})

export default router