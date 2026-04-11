import express from "express"
import User from "../models/User.js"
import Blog from "../models/Blog.js"
import auth from "../middleware/authMiddleware.js"

const router = express.Router()

// ─── CHECK ADMIN MIDDLEWARE ───
const isAdmin = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id)
    if (!user || !user.isAdmin) return res.status(403).json({ message: "Admin access required" })
    next()
  } catch {
    res.status(500).json({ message: "Server error" })
  }
}

// ─── GET ALL USERS ───
router.get("/users", auth, isAdmin, async (req, res) => {
  try {
    const users = await User.find().select("-password").sort({ createdAt: -1 })
    res.json(users)
  } catch { res.status(500).json({ message: "Server error" }) }
})

// ─── GET ALL BLOGS ───
router.get("/blogs", auth, isAdmin, async (req, res) => {
  try {
    const blogs = await Blog.find().populate("author", "username email").sort({ createdAt: -1 })
    res.json(blogs)
  } catch { res.status(500).json({ message: "Server error" }) }
})

// ─── DELETE ANY BLOG ───
router.delete("/blogs/:id", auth, isAdmin, async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id)
    if (!blog) return res.status(404).json({ message: "Blog not found" })
    await blog.deleteOne()
    res.json({ message: "Blog deleted by admin" })
  } catch { res.status(500).json({ message: "Server error" }) }
})

// ─── DELETE ANY USER ───
router.delete("/users/:id", auth, isAdmin, async (req, res) => {
  try {
    const user = await User.findById(req.params.id)
    if (!user) return res.status(404).json({ message: "User not found" })
    if (user.isAdmin) return res.status(400).json({ message: "Cannot delete admin" })
    await user.deleteOne()
    await Blog.deleteMany({ author: req.params.id })
    res.json({ message: "User deleted" })
  } catch { res.status(500).json({ message: "Server error" }) }
})

// ─── GET STATS — safe version ───
router.get("/stats", auth, isAdmin, async (req, res) => {
  try {
    const totalUsers = await User.countDocuments()
    const totalBlogs = await Blog.countDocuments()

    // safe likes count
    const likesResult = await Blog.aggregate([
      { $group: { _id: null, total: { $sum: "$likes" } } }
    ])
    const totalLikes = likesResult[0]?.total || 0

    // safe comments count — handle blogs without comments array
    const allBlogs = await Blog.find({}, "comments")
    const totalComments = allBlogs.reduce((acc, blog) => {
      return acc + (Array.isArray(blog.comments) ? blog.comments.length : 0)
    }, 0)

    res.json({ totalUsers, totalBlogs, totalLikes, totalComments })
  } catch (err) {
    console.log("Stats error:", err)
    res.status(500).json({ message: "Server error" })
  }
})

export default router