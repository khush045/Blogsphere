import Blog from "../models/Blog.js"

export const getBlogs = async (req, res) => {
  try {
    const blogs = await Blog.find().populate("author", "username email").sort({ createdAt: -1 })
    res.json(blogs)
  } catch { res.status(500).json({ message: "Server error" }) }
}

export const getBlogById = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id).populate("author", "username email")
    if (!blog) return res.status(404).json({ message: "Blog not found" })
    res.json(blog)
  } catch { res.status(500).json({ message: "Server error" }) }
}

export const createBlog = async (req, res) => {
  try {
    const blog = new Blog({ ...req.body, author: req.user.id })
    const saved = await blog.save()
    const populated = await saved.populate("author", "username email")
    res.status(201).json(populated)
  } catch { res.status(500).json({ message: "Server error" }) }
}

export const updateBlog = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id)
    if (!blog) return res.status(404).json({ message: "Blog not found" })
    if (blog.author.toString() !== req.user.id) return res.status(403).json({ message: "Not authorized" })
    const { title, description, category, image } = req.body
    if (title) blog.title = title
    if (description) blog.description = description
    if (category !== undefined) blog.category = category
    if (image !== undefined) blog.image = image
    await blog.save()
    const updated = await blog.populate("author", "username email")
    res.json(updated)
  } catch { res.status(500).json({ message: "Server error" }) }
}

export const deleteBlog = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id)
    if (!blog) return res.status(404).json({ message: "Blog not found" })
    if (blog.author.toString() !== req.user.id) return res.status(403).json({ message: "Not authorized" })
    await blog.deleteOne()
    res.json({ message: "Blog deleted" })
  } catch { res.status(500).json({ message: "Server error" }) }
}

export const likeBlog = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id)
    if (!blog) return res.status(404).json({ message: "Blog not found" })
    blog.likes += 1
    await blog.save()
    res.json(blog)
  } catch { res.status(500).json({ message: "Server error" }) }
}

// ─── ADD COMMENT ───
export const addComment = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id)
    if (!blog) return res.status(404).json({ message: "Blog not found" })

    const comment = {
      user: req.user.id,
      username: req.body.username,
      text: req.body.text
    }

    blog.comments.push(comment)
    await blog.save()
    res.json(blog)
  } catch { res.status(500).json({ message: "Server error" }) }
}

// ─── DELETE COMMENT ───
export const deleteComment = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.blogId)
    if (!blog) return res.status(404).json({ message: "Blog not found" })

    blog.comments = blog.comments.filter(
      c => c._id.toString() !== req.params.commentId
    )
    await blog.save()
    res.json(blog)
  } catch { res.status(500).json({ message: "Server error" }) }
}
