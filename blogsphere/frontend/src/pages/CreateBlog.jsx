import { useState, useRef } from "react"
import { useBlog } from "../Context/BlogContext"
import { useNavigate, Link } from "react-router-dom"
import axios from "axios"

const CLOUD_NAME = "dfvxo3v58"
const UPLOAD_PRESET = "jklmd3aj"

function CreateBlog() {
  const { addBlog, categories, user } = useBlog()
  const navigate = useNavigate()

  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [category, setCategory] = useState("")
  const [customCategory, setCustomCategory] = useState("")
  const [imageUrl, setImageUrl] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [uploadLoading, setUploadLoading] = useState(false)
  const [dragOver, setDragOver] = useState(false)

  const fileInputRef = useRef(null)

  const isCustom = category === "other"
  const finalCategory = isCustom ? customCategory : category

  // ─── UPLOAD IMAGE TO CLOUDINARY ───
  const uploadToCloudinary = async (file) => {
    if (!file) return
    if (!file.type.startsWith("image/")) {
      setError("Only image files allowed!")
      return
    }
    if (file.size > 5 * 1024 * 1024) {
      setError("Image size must be under 5MB!")
      return
    }

    setUploadLoading(true)
    setError("")
    try {
      const formData = new FormData()
      formData.append("file", file)
      formData.append("upload_preset", UPLOAD_PRESET)

      const res = await axios.post(
        `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`,
        formData
      )
      setImageUrl(res.data.secure_url)
    } catch (err) {
      setError("Image upload failed. Try URL instead.")
    } finally {
      setUploadLoading(false)
    }
  }

  // ─── DRAG & DROP HANDLERS ───
  const handleDragOver = (e) => {
    e.preventDefault()
    setDragOver(true)
  }

  const handleDragLeave = () => setDragOver(false)

  const handleDrop = (e) => {
    e.preventDefault()
    setDragOver(false)
    const file = e.dataTransfer.files[0]
    if (file) uploadToCloudinary(file)
  }

  const handleFileSelect = (e) => {
    const file = e.target.files[0]
    if (file) uploadToCloudinary(file)
  }

  if (!user) {
    return (
      <div className="create-page">
        <div className="create-card" style={{ textAlign: "center" }}>
          <h2>Please login first</h2>
          <Link to="/login" className="add-blog-btn" style={{ display: "inline-block", marginTop: "16px" }}>
            Go to Login
          </Link>
        </div>
      </div>
    )
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError("")
    if (!title || !description || !finalCategory) {
      return setError("Title, description and category are required")
    }
    try {
      setLoading(true)
      await addBlog({ title, description, category: finalCategory, image: imageUrl })
      navigate("/dashboard")
    } catch (err) {
      setError(err.response?.data?.message || "Failed to create blog")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="create-page">
      <div className="create-card">
        <h2>✍ Create New Blog</h2>
        {error && <p className="error">{error}</p>}

        <form onSubmit={handleSubmit}>

          <div className="form-group">
            <label>Blog Title *</label>
            <input
              type="text"
              placeholder="Enter a catchy title..."
              value={title}
              onChange={e => setTitle(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Category *</label>
            <select value={category} onChange={e => setCategory(e.target.value)} required>
              <option value="">Select Category</option>
              {categories.filter(c => c !== "All").map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
              <option value="other">+ Add New Category</option>
            </select>
          </div>

          {isCustom && (
            <div className="form-group">
              <label>New Category Name *</label>
              <input
                type="text"
                placeholder="Type your category..."
                value={customCategory}
                onChange={e => setCustomCategory(e.target.value)}
                required
              />
            </div>
          )}

          <div className="form-group">
            <label>Description *</label>
            <textarea
              placeholder="Write your blog content here..."
              value={description}
              onChange={e => setDescription(e.target.value)}
              rows={6}
              required
            />
          </div>

          {/* ── IMAGE UPLOAD ── */}
          <div className="form-group">
            <label>Blog Image</label>

            {/* Drag & Drop Zone */}
            <div
              className={`dropzone ${dragOver ? "dragover" : ""} ${uploadLoading ? "uploading" : ""}`}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current.click()}
            >
              {uploadLoading ? (
                <div className="dropzone-content">
                  <span className="dropzone-icon">⏳</span>
                  <p>Uploading...</p>
                </div>
              ) : imageUrl ? (
                <div className="dropzone-content">
                  <span className="dropzone-icon">✅</span>
                  <p>Image uploaded! Click to change</p>
                </div>
              ) : (
                <div className="dropzone-content">
                  <span className="dropzone-icon">📸</span>
                  <p><strong>Drag & drop</strong> image here</p>
                  <p className="dropzone-sub">or click to browse — max 5MB</p>
                </div>
              )}
            </div>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              style={{ display: "none" }}
              onChange={handleFileSelect}
            />

            {/* OR URL input */}
            <div className="url-divider">
              <span>or paste image URL</span>
            </div>

            <input
              type="text"
              placeholder="https://example.com/image.jpg"
              value={imageUrl}
              onChange={e => setImageUrl(e.target.value)}
            />

            {/* Preview */}
            {imageUrl && (
              <div className="img-preview-wrapper">
                <img src={imageUrl} alt="preview" className="img-preview" />
                <button
                  type="button"
                  className="img-remove-btn"
                  onClick={() => setImageUrl("")}
                >
                  ✕ Remove
                </button>
              </div>
            )}
          </div>

          <button type="submit" disabled={loading || uploadLoading}>
            {loading ? "Publishing..." : "🚀 Publish Blog"}
          </button>

        </form>
      </div>
    </div>
  )
}

export default CreateBlog
