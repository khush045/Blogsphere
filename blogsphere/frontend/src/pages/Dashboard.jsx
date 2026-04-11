import { useState } from "react"
import { useBlog } from "../Context/BlogContext"
import { Link, useNavigate } from "react-router-dom"

function Dashboard() {
  const { blogs, user, deleteBlog, updateBlogInContext, categories } = useBlog()
  const navigate = useNavigate()

  const [editingBlog, setEditingBlog] = useState(null)
  const [editTitle, setEditTitle] = useState("")
  const [editDescription, setEditDescription] = useState("")
  const [editCategory, setEditCategory] = useState("")
  const [editImage, setEditImage] = useState("")
  const [editLoading, setEditLoading] = useState(false)
  const [editError, setEditError] = useState("")

  if (!user) {
    return (
      <div className="dashboard-container">
        <div className="dash-login-prompt">
          <h2>Please login to view your dashboard</h2>
          <Link to="/login" className="add-blog-btn">Go to Login</Link>
        </div>
      </div>
    )
  }

  const myBlogs = blogs.filter(b => b.author?._id === user._id || b.author === user._id)

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this blog?")) {
      await deleteBlog(id)
    }
  }

  const openEdit = (blog) => {
    setEditingBlog(blog)
    setEditTitle(blog.title)
    setEditDescription(blog.description)
    setEditCategory(blog.category || "")
    setEditImage(blog.image || "")
    setEditError("")
  }

  const closeEdit = () => setEditingBlog(null)

  const handleEditSave = async (e) => {
    e.preventDefault()
    setEditError("")
    setEditLoading(true)
    try {
      await updateBlogInContext(editingBlog._id, {
        title: editTitle,
        description: editDescription,
        category: editCategory,
        image: editImage
      })
      closeEdit()
    } catch (err) {
      setEditError(err.response?.data?.message || "Edit failed")
    } finally {
      setEditLoading(false)
    }
  }

  return (
    <div className="dashboard-container">

      <div className="dashboard-header">
        <div>
          <h1>My Dashboard</h1>
          <p className="welcome-text">Welcome back, <strong>@{user.username}</strong> 👋</p>
        </div>
        <Link to="/create" className="add-blog-btn">+ Add New Blog</Link>
      </div>

      <div className="dash-stats">
        <div className="dash-stat-box">
          <span className="dash-stat-num">{myBlogs.length}</span>
          <span className="dash-stat-label">Total Blogs</span>
        </div>
        <div className="dash-stat-box">
          <span className="dash-stat-num">{myBlogs.reduce((a, b) => a + (b.likes || 0), 0)}</span>
          <span className="dash-stat-label">Total Likes</span>
        </div>
        <div className="dash-stat-box">
          <span className="dash-stat-num">{[...new Set(myBlogs.map(b => b.category).filter(Boolean))].length}</span>
          <span className="dash-stat-label">Categories</span>
        </div>
      </div>

      <div className="dashboard-card">
        <h2>My Blog Posts</h2>
        <table className="dashboard-table">
          <thead>
            <tr>
              <th>Title</th>
              <th>Category</th>
              <th>Likes</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {myBlogs.length === 0 ? (
              <tr>
                <td colSpan="5" style={{ textAlign: "center", padding: "40px", color: "#94a3b8" }}>
                  No blogs yet. <Link to="/create">Write your first blog →</Link>
                </td>
              </tr>
            ) : (
              myBlogs.map(blog => (
                <tr key={blog._id}>
                  <td>
                    <Link to={`/blog/${blog._id}`} className="blog-title-link">{blog.title}</Link>
                  </td>
                  <td><span className="category">{blog.category || "—"}</span></td>
                  <td>❤ {blog.likes || 0}</td>
                  <td><span className="status-badge">Published</span></td>
                  <td>
                    <div className="actions">
                      <button className="view-btn" onClick={() => navigate(`/blog/${blog._id}`)}>View</button>
                      <button className="edit-btn" onClick={() => openEdit(blog)}>Edit</button>
                      <button className="delete-btn" onClick={() => handleDelete(blog._id)}>Delete</button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {editingBlog && (
        <div className="modal-overlay" onClick={closeEdit}>
          <div className="modal-card" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2>✏️ Edit Blog</h2>
              <button className="modal-close" onClick={closeEdit}>✕</button>
            </div>

            {editError && <p className="error" style={{ marginBottom: "12px" }}>{editError}</p>}

            <form onSubmit={handleEditSave} className="modal-form">
              <div className="form-group">
                <label>Title *</label>
                <input type="text" value={editTitle} onChange={e => setEditTitle(e.target.value)} required />
              </div>

              <div className="form-group">
                <label>Category</label>
                <select value={editCategory} onChange={e => setEditCategory(e.target.value)}>
                  <option value="">Select Category</option>
                  {categories.filter(c => c !== "All").map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label>Description *</label>
                <textarea value={editDescription} onChange={e => setEditDescription(e.target.value)} rows={5} required />
              </div>

              <div className="form-group">
                <label>Image URL</label>
                <input type="text" value={editImage} onChange={e => setEditImage(e.target.value)} placeholder="https://..." />
                {editImage && <img src={editImage} alt="preview" className="img-preview" />}
              </div>

              <div className="modal-actions">
                <button type="button" className="modal-cancel-btn" onClick={closeEdit}>Cancel</button>
                <button type="submit" className="modal-save-btn" disabled={editLoading}>
                  {editLoading ? "Saving..." : "Save Changes"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default Dashboard
