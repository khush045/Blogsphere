import { createContext, useState, useEffect, useContext } from "react"
import axios from "axios"

const BlogContext = createContext()

const DEFAULT_CATEGORIES = ["All", "Movies", "Sports", "Anime", "News", "Economy", "Gaming"]

function BlogProvider({ children }) {
  const [blogs, setBlogs] = useState([])
  const [user, setUser] = useState(null)
  const [categories, setCategories] = useState(DEFAULT_CATEGORIES)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const token = localStorage.getItem("token")
    if (token) fetchMe(token)
    else setLoading(false)
    fetchBlogs()
  }, [])

  const fetchMe = async (token) => {
    try {
      const res = await axios.get("http://localhost:5000/api/auth/me", {
        headers: { Authorization: `Bearer ${token}` }
      })
      setUser(res.data)
    } catch {
      localStorage.removeItem("token")
    } finally {
      setLoading(false)
    }
  }

  const fetchBlogs = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/blogs")
      setBlogs(res.data)
      const blogCats = res.data.map(b => b.category).filter(Boolean)
      const allCats = ["All", ...new Set([...DEFAULT_CATEGORIES.slice(1), ...blogCats])]
      setCategories(allCats)
    } catch (err) {
      console.log("Error fetching blogs:", err)
    }
  }

  const addBlog = async (blogData) => {
    const token = localStorage.getItem("token")
    const res = await axios.post("http://localhost:5000/api/blogs", blogData, {
      headers: { Authorization: `Bearer ${token}` }
    })
    setBlogs(prev => [res.data, ...prev])
    if (blogData.category && !categories.includes(blogData.category)) {
      setCategories(prev => [...prev, blogData.category])
    }
    return res.data
  }

  const updateBlogInContext = async (id, blogData) => {
    const token = localStorage.getItem("token")
    const res = await axios.put(`http://localhost:5000/api/blogs/${id}`, blogData, {
      headers: { Authorization: `Bearer ${token}` }
    })
    setBlogs(prev => prev.map(b => b._id === id ? res.data : b))
    return res.data
  }

  const deleteBlog = async (id) => {
    const token = localStorage.getItem("token")
    await axios.delete(`http://localhost:5000/api/blogs/${id}`, {
      headers: { Authorization: `Bearer ${token}` }
    })
    setBlogs(prev => prev.filter(b => b._id !== id))
  }

  // ─── ADD COMMENT ───
  const addComment = async (blogId, text) => {
    const token = localStorage.getItem("token")
    const res = await axios.post(
      `http://localhost:5000/api/blogs/${blogId}/comments`,
      { text, username: user.username },
      { headers: { Authorization: `Bearer ${token}` } }
    )
    setBlogs(prev => prev.map(b => b._id === blogId ? res.data : b))
    return res.data
  }

  // ─── DELETE COMMENT ───
  const deleteComment = async (blogId, commentId) => {
    const token = localStorage.getItem("token")
    const res = await axios.delete(
      `http://localhost:5000/api/blogs/${blogId}/comments/${commentId}`,
      { headers: { Authorization: `Bearer ${token}` } }
    )
    setBlogs(prev => prev.map(b => b._id === blogId ? res.data : b))
  }

  const login = async (identifier, password) => {
    const res = await axios.post("http://localhost:5000/api/auth/login", { identifier, password })
    localStorage.setItem("token", res.data.token)
    await fetchMe(res.data.token)
  }

  const logout = () => {
    localStorage.removeItem("token")
    setUser(null)
  }

  return (
    <BlogContext.Provider value={{
      blogs, user, categories, setCategories, loading,
      addBlog, updateBlogInContext, deleteBlog,
      addComment, deleteComment,
      login, logout, fetchBlogs
    }}>
      {children}
    </BlogContext.Provider>
  )
}

function useBlog() {
  return useContext(BlogContext)
}

export { BlogContext, BlogProvider, useBlog }
