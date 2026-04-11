import { Link } from "react-router-dom"

function BlogCard({ blog }) {
  return (
    <div className="blog-card">
      <div className="card-image-wrapper">
        <img
          src={blog.image || "https://placehold.co/400x200/1e293b/94a3b8?text=BlogSphere"}
          alt={blog.title}
        />
      </div>

      {blog.category && <span className="card-category">{blog.category}</span>}

      <h3>{blog.title}</h3>
      <p className="desc">{blog.description}</p>

      <div className="card-footer">
        <span className="card-author">✍ {blog.author?.username || "Anonymous"}</span>
        <span className="card-likes">❤ {blog.likes || 0}</span>
      </div>

      <Link to={`/blog/${blog._id}`} className="read-btn">Read More</Link>
    </div>
  )
}

export default BlogCard
