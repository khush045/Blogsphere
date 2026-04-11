import express from "express"
import {
  getBlogs, getBlogById, createBlog, updateBlog, deleteBlog, likeBlog,
  addComment, deleteComment
} from "../controllers/blogController.js"
import auth from "../middleware/authMiddleware.js"

const router = express.Router()

router.get("/", getBlogs)
router.post("/", auth, createBlog)
router.get("/:id", getBlogById)
router.put("/like/:id", likeBlog)
router.put("/:id", auth, updateBlog)
router.delete("/:id", auth, deleteBlog)

// ─── COMMENTS ───
router.post("/:id/comments", auth, addComment)
router.delete("/:blogId/comments/:commentId", auth, deleteComment)

export default router
