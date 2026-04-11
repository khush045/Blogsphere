import { useState } from "react"
import { useBlog } from "../Context/BlogContext"
import BlogCard from "../components/BlogCard"

function Home() {
  const { blogs, categories } = useBlog()
  const [search, setSearch] = useState("")
  const [category, setCategory] = useState("All")

  const filteredBlogs = blogs.filter(blog =>
    (category === "All" || blog.category === category) &&
    blog.title.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="container">

      <div className="top-bar">
        <h2 className="page-title">Latest Blogs</h2>
        <div className="search-wrapper">
          <input
            type="text"
            className="search-bar"
            placeholder="Search blogs..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          <span className="search-icon">🔍</span>
        </div>
      </div>

      <div className="category-section">
        <h3 className="category-title">Categories</h3>
        <div className="category-bar">
          {categories.map(cat => (
            <button
              key={cat}
              className={`cat-btn ${category === cat ? "active" : ""}`}
              onClick={() => setCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="blog-grid">
        {filteredBlogs.length === 0 ? (
          <p style={{ color: "#94a3b8", marginTop: "20px" }}>
            No blogs found {category !== "All" ? `in "${category}"` : ""}
          </p>
        ) : (
          filteredBlogs.map(blog => <BlogCard key={blog._id} blog={blog} />)
        )}
      </div>

    </div>
  )
}

export default Home
