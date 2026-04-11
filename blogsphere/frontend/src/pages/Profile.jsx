import { useBlog } from "../Context/BlogContext"
import { Link, useNavigate } from "react-router-dom"

function Profile() {
  const { user, blogs, deleteBlog, logout } = useBlog()
  const navigate = useNavigate()

  if (!user) {
    return (
      <div className="profile-empty">
        <h2>Please <Link to="/login">login</Link> to see your profile</h2>
      </div>
    )
  }

  const myBlogs = blogs.filter(b => b.author?._id === user._id || b.author === user._id)

  const handleLogout = () => { logout(); navigate("/login") }
  const handleDelete = async (id) => {
    if (window.confirm("Delete this blog?")) await deleteBlog(id)
  }

  return (
    <div className="profile-container">

      <div className="profile-card">
        <div className="profile-avatar">{user.username.charAt(0).toUpperCase()}</div>
        <div className="profile-info">
          <h2 className="profile-name">@{user.username}</h2>
          <p className="profile-email">📧 {user.email}</p>
          <p className="profile-joined">🗓 Member of BlogSphere</p>
        </div>
        <button className="profile-logout-btn" onClick={handleLogout}>Logout</button>
      </div>

      <div className="profile-stats">
        <div className="stat-box">
          <span className="stat-num">{myBlogs.length}</span>
          <span className="stat-label">Blogs Published</span>
        </div>
        <div className="stat-box">
          <span className="stat-num">{myBlogs.reduce((a, b) => a + (b.likes || 0), 0)}</span>
          <span className="stat-label">Total Likes</span>
        </div>
        <div className="stat-box">
          <span className="stat-num">{[...new Set(myBlogs.map(b => b.category).filter(Boolean))].length}</span>
          <span className="stat-label">Categories</span>
        </div>
      </div>

      <div className="profile-blogs-section">
        <div className="profile-blogs-header">
          <h2>My Blogs</h2>
          <Link to="/create" className="add-blog-btn">+ New Blog</Link>
        </div>

        {myBlogs.length === 0 ? (
          <div className="no-blogs">
            <p>You haven't written any blogs yet.</p>
            <Link to="/create" className="add-blog-btn">Write your first blog →</Link>
          </div>
        ) : (
          <div className="profile-blog-grid">
            {myBlogs.map(blog => (
              <div key={blog._id} className="profile-blog-card">
                {blog.image && (
                  <div className="profile-blog-img">
                    <img src={blog.image} alt={blog.title} />
                  </div>
                )}
                <div className="profile-blog-body">
                  <span className="profile-blog-cat">{blog.category}</span>
                  <h3>{blog.title}</h3>
                  <p>{blog.description?.slice(0, 100)}...</p>
                  <div className="profile-blog-actions">
                    <span className="blog-likes">❤ {blog.likes || 0}</span>
                    <Link to={`/blog/${blog._id}`} className="view-btn">View</Link>
                    <button className="delete-btn" onClick={() => handleDelete(blog._id)}>Delete</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  )
}

export default Profile
