import { useState, useEffect } from "react"
import { useBlog } from "../Context/BlogContext"
import { Link, useNavigate } from "react-router-dom"
import axios from "axios"

function AdminPanel() {
  const { user, loading, fetchBlogs } = useBlog()
  const navigate = useNavigate()

  const [stats, setStats] = useState(null)
  const [users, setUsers] = useState([])
  const [blogs, setBlogs] = useState([])
  const [activeTab, setActiveTab] = useState("stats")
  const [dataLoading, setDataLoading] = useState(false)
  const [error, setError] = useState("")

  useEffect(() => {
    // loading se wait karo pehle
    if (loading) return
    if (!user) { navigate("/login"); return }
    if (!user.isAdmin) { navigate("/"); return }
    fetchData()
  }, [user, loading])

  const fetchData = async () => {
    const token = localStorage.getItem("token")
    const headers = { Authorization: `Bearer ${token}` }
    setDataLoading(true)
    setError("")
    try {
      const [statsRes, usersRes, blogsRes] = await Promise.all([
        axios.get("${import.meta.env.VITE_API_URL}/api/admin/stats", { headers }),
        axios.get("${import.meta.env.VITE_API_URL}/api/admin/users", { headers }),
        axios.get("${import.meta.env.VITE_API_URL}/api/admin/blogs", { headers })
      ])
      setStats(statsRes.data)
      setUsers(usersRes.data)
      setBlogs(blogsRes.data)
    } catch (err) {
      console.log("Admin fetch error:", err)
      setError("Failed to load data: " + (err.response?.data?.message || err.message))
    } finally {
      setDataLoading(false)
    }
  }

  const handleDeleteBlog = async (id) => {
    if (!window.confirm("Delete this blog?")) return
    const token = localStorage.getItem("token")
    try {
      await axios.delete(`${import.meta.env.VITE_API_URL}/api/admin/blogs/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      })
      setBlogs(prev => prev.filter(b => b._id !== id))
      fetchBlogs()
    } catch (err) {
      alert("Error: " + err.response?.data?.message)
    }
  }

  const handleDeleteUser = async (id) => {
    if (!window.confirm("Delete this user and all their blogs?")) return
    const token = localStorage.getItem("token")
    try {
      await axios.delete(`${import.meta.env.VITE_API_URL}/api/admin/users/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      })
      setUsers(prev => prev.filter(u => u._id !== id))
      setBlogs(prev => prev.filter(b => b.author?._id !== id))
      fetchBlogs()
    } catch (err) {
      alert("Error: " + err.response?.data?.message)
    }
  }

  if (loading) return <div className="admin-loading">Loading...</div>
  if (!user || !user.isAdmin) return null

  return (
    <div className="admin-container">

      <div className="admin-header">
        <div>
          <h1>⚙️ Admin Panel</h1>
          <p className="welcome-text">Welcome, <strong>@{user.username}</strong> — Full control mode 🔥</p>
        </div>
        <button className="add-blog-btn" onClick={fetchData}>🔄 Refresh</button>
      </div>

      <div className="admin-tabs">
        <button className={`admin-tab ${activeTab === "stats" ? "active" : ""}`} onClick={() => setActiveTab("stats")}>📊 Stats</button>
        <button className={`admin-tab ${activeTab === "blogs" ? "active" : ""}`} onClick={() => setActiveTab("blogs")}>📝 All Blogs ({blogs.length})</button>
        <button className={`admin-tab ${activeTab === "users" ? "active" : ""}`} onClick={() => setActiveTab("users")}>👥 All Users ({users.length})</button>
      </div>

      {error && <p className="error" style={{ marginBottom: "16px" }}>{error}</p>}

      {dataLoading ? (
        <div className="admin-loading">Loading data...</div>
      ) : (
        <>
          {/* STATS */}
          {activeTab === "stats" && (
            <div className="admin-stats-grid">
              <div className="admin-stat-box">
                <span className="admin-stat-icon">👥</span>
                <span className="admin-stat-num">{stats?.totalUsers ?? 0}</span>
                <span className="admin-stat-label">Total Users</span>
              </div>
              <div className="admin-stat-box">
                <span className="admin-stat-icon">📝</span>
                <span className="admin-stat-num">{stats?.totalBlogs ?? 0}</span>
                <span className="admin-stat-label">Total Blogs</span>
              </div>
              <div className="admin-stat-box">
                <span className="admin-stat-icon">❤️</span>
                <span className="admin-stat-num">{stats?.totalLikes ?? 0}</span>
                <span className="admin-stat-label">Total Likes</span>
              </div>
              <div className="admin-stat-box">
                <span className="admin-stat-icon">💬</span>
                <span className="admin-stat-num">{stats?.totalComments ?? 0}</span>
                <span className="admin-stat-label">Total Comments</span>
              </div>
            </div>
          )}

          {/* BLOGS */}
          {activeTab === "blogs" && (
            <div className="admin-card">
              <h2>All Blogs</h2>
              <table className="dashboard-table">
                <thead>
                  <tr>
                    <th>Title</th>
                    <th>Author</th>
                    <th>Category</th>
                    <th>Likes</th>
                    <th>Comments</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {blogs.length === 0 ? (
                    <tr><td colSpan="6" style={{ textAlign: "center", padding: "30px", color: "#94a3b8" }}>No blogs yet</td></tr>
                  ) : (
                    blogs.map(blog => (
                      <tr key={blog._id}>
                        <td><Link to={`/blog/${blog._id}`} className="blog-title-link">{blog.title}</Link></td>
                        <td>@{blog.author?.username || "Unknown"}</td>
                        <td><span className="category">{blog.category || "—"}</span></td>
                        <td>❤ {blog.likes || 0}</td>
                        <td>💬 {blog.comments?.length || 0}</td>
                        <td><button className="delete-btn" onClick={() => handleDeleteBlog(blog._id)}>Delete</button></td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          )}

          {/* USERS */}
          {activeTab === "users" && (
            <div className="admin-card">
              <h2>All Users</h2>
              <table className="dashboard-table">
                <thead>
                  <tr>
                    <th>Username</th>
                    <th>Email</th>
                    <th>Role</th>
                    <th>Joined</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {users.length === 0 ? (
                    <tr><td colSpan="5" style={{ textAlign: "center", padding: "30px", color: "#94a3b8" }}>No users found</td></tr>
                  ) : (
                    users.map(u => (
                      <tr key={u._id}>
                        <td><strong>@{u.username}</strong></td>
                        <td>{u.email}</td>
                        <td>
                          {u.isAdmin
                            ? <span className="admin-badge">⚙️ Admin</span>
                            : <span className="user-badge">👤 User</span>
                          }
                        </td>
                        <td>{new Date(u.createdAt).toLocaleDateString("en-IN")}</td>
                        <td>
                          {!u.isAdmin
                            ? <button className="delete-btn" onClick={() => handleDeleteUser(u._id)}>Delete</button>
                            : <span style={{ color: "#94a3b8", fontSize: "12px" }}>Protected</span>
                          }
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          )}
        </>
      )}
    </div>
  )
}

export default AdminPanel
