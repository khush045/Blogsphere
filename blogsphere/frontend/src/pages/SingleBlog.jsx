import { useParams, Link } from "react-router-dom"
import { useState } from "react"
import { useBlog } from "../Context/BlogContext"
import axios from "axios"
import "./SingleBLog.css"

function SingleBlog() {
  const { id } = useParams()
  const { blogs, fetchBlogs, user, addComment, deleteComment } = useBlog()
  const [liked, setLiked] = useState(false)
  const [commentText, setCommentText] = useState("")
  const [commentLoading, setCommentLoading] = useState(false)

  const blog = blogs.find(b => b._id === id)
  const recommended = blog
    ? blogs.filter(b => b._id !== id && b.category === blog.category).slice(0, 4)
    : []
  const fallback = blogs.filter(b => b._id !== id).slice(0, 4)
  const sidebarBlogs = recommended.length > 0 ? recommended : fallback

  if (!blog) return (
    <div className="container" style={{ paddingTop: "60px" }}>
      <h2>Blog not found 😕</h2>
      <Link to="/" className="back-link">← Go Home</Link>
    </div>
  )

  const handleLike = async () => {
    if (liked) return
    try {
      await axios.put(`${import.meta.env.VITE_API_URL}/api/blogs/like/${blog._id}`)
      setLiked(true)
      fetchBlogs()
    } catch (err) {
      console.log(err)
    }
  }

  const handleAddComment = async (e) => {
    e.preventDefault()
    if (!commentText.trim()) return
    setCommentLoading(true)
    try {
      await addComment(blog._id, commentText)
      setCommentText("")
    } catch (err) {
      console.log(err)
    } finally {
      setCommentLoading(false)
    }
  }

  const handleDeleteComment = async (commentId) => {
    if (!window.confirm("Delete this comment?")) return
    try {
      await deleteComment(blog._id, commentId)
    } catch (err) {
      console.log(err)
    }
  }

  return (
    <div className="single-blog-container">

      {blog.image && (
        <div className="hero-section">
          <img src={blog.image} alt={blog.title} />
        </div>
      )}

      <div className="content-layout">

        <div className="main-blog">
          {blog.category && <span className="single-category">{blog.category}</span>}

          <h1 className="single-title">{blog.title}</h1>

          <div className="blog-meta">
            <div className="meta-left">
              <span className="meta-avatar">{(blog.author?.username || "A").charAt(0).toUpperCase()}</span>
              <div className="meta-text">
                <span className="meta-author">✍ {blog.author?.username || "Anonymous"}</span>
                <span className="meta-date">
                  📅 {blog.createdAt ? new Date(blog.createdAt).toLocaleDateString("en-IN", {
                    day: "numeric", month: "long", year: "numeric"
                  }) : ""}
                </span>
              </div>
            </div>
            <span className="meta-likes">❤ {blog.likes || 0} likes</span>
          </div>

          <hr className="blog-divider" />

          <div className="blog-content">{blog.description}</div>

          <div className="like-section">
            <button className={`like-btn ${liked ? "liked" : ""}`} onClick={handleLike} disabled={liked}>
              {liked ? "❤ Liked!" : "🤍 Like this blog"}
            </button>
            {liked && <span className="like-thanks">Thanks for the love! 🎉</span>}
          </div>

          {/* ── COMMENTS SECTION ── */}
          <div className="comments-section">
            <h3 className="comments-title">💬 Comments ({blog.comments?.length || 0})</h3>

            {/* Add comment form */}
            {user ? (
              <form onSubmit={handleAddComment} className="comment-form">
                <div className="comment-input-row">
                  <span className="comment-avatar">{user.username.charAt(0).toUpperCase()}</span>
                  <input
                    type="text"
                    placeholder="Write a comment..."
                    value={commentText}
                    onChange={e => setCommentText(e.target.value)}
                    className="comment-input"
                  />
                  <button type="submit" className="comment-submit-btn" disabled={commentLoading}>
                    {commentLoading ? "..." : "Post"}
                  </button>
                </div>
              </form>
            ) : (
              <p className="comment-login-msg">
                <Link to="/login">Login</Link> to leave a comment
              </p>
            )}

            {/* Comments list */}
            <div className="comments-list">
              {!blog.comments || blog.comments.length === 0 ? (
                <p className="no-comments">No comments yet. Be the first! 💬</p>
              ) : (
                blog.comments.map(comment => (
                  <div key={comment._id} className="comment-card">
                    <div className="comment-header">
                      <span className="comment-user-avatar">
                        {comment.username.charAt(0).toUpperCase()}
                      </span>
                      <div className="comment-meta">
                        <span className="comment-username">@{comment.username}</span>
                        <span className="comment-date">
                          {new Date(comment.createdAt).toLocaleDateString("en-IN")}
                        </span>
                      </div>
                      {/* delete if own comment or admin */}
                      {user && (user._id === comment.user || user.isAdmin) && (
                        <button
                          className="comment-delete-btn"
                          onClick={() => handleDeleteComment(comment._id)}
                        >
                          ✕
                        </button>
                      )}
                    </div>
                    <p className="comment-text">{comment.text}</p>
                  </div>
                ))
              )}
            </div>
          </div>

          <Link to="/" className="back-link">← Back to all blogs</Link>
        </div>

        <div className="sidebar">
          <h3 className="sidebar-title">{recommended.length > 0 ? "More like this" : "Read More"}</h3>
          {sidebarBlogs.length === 0 ? (
            <p className="sidebar-empty">No other blogs yet</p>
          ) : (
            sidebarBlogs.map(b => (
              <div key={b._id} className="sidebar-card">
                <img
                  src={b.image || `https://placehold.co/90x65/1e293b/94a3b8?text=Blog`}
                  alt={b.title}
                />
                <div className="sidebar-card-info">
                  {b.category && <span className="sidebar-cat">{b.category}</span>}
                  <h4>{b.title}</h4>
                  <Link to={`/blog/${b._id}`} className="sidebar-read-link">Read More →</Link>
                </div>
              </div>
            ))
          )}
        </div>

      </div>
    </div>
  )
}

export default SingleBlog
