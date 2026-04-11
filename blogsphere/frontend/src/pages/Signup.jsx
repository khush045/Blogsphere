import { useState } from "react"
import axios from "axios"
import { useNavigate, Link } from "react-router-dom"

function Signup() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ username: "", email: "", password: "", confirmPassword: "" })
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value })

  // ✅ proper email validation
  const isValidEmail = (email) => {
    const regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
    return regex.test(email)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError("")

    if (form.username.length < 3) return setError("Username must be at least 3 characters")
    if (!isValidEmail(form.email)) return setError("Please enter a valid email address")
    if (form.password.length < 8) return setError("Password must be at least 8 characters")
    if (form.password !== form.confirmPassword) return setError("Passwords do not match")

    try {
      setLoading(true)
      await axios.post("${import.meta.env.VITE_API_URL}/api/auth/signup", {
        username: form.username,
        email: form.email,
        password: form.password
      })
      navigate("/login")
    } catch (err) {
      setError(err.response?.data?.message || "Signup failed")
    } finally {
      setLoading(false)
    }
  }

  const getPasswordStrength = (pass) => {
    if (pass.length === 0) return null
    if (pass.length < 8) return { label: "Too short", color: "#ef4444", width: "25%" }
    if (pass.length < 10) return { label: "Weak", color: "#f97316", width: "50%" }
    if (pass.length < 12) return { label: "Good", color: "#eab308", width: "75%" }
    return { label: "Strong 💪", color: "#22c55e", width: "100%" }
  }

  const strength = getPasswordStrength(form.password)

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h2>Create Account</h2>
        {error && <p className="error">{error}</p>}

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="username"
            placeholder="Username (min 3 chars)"
            value={form.username}
            onChange={handleChange}
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={form.email}
            onChange={handleChange}
            required
          />
          <div>
            <input
              type="password"
              name="password"
              placeholder="Password (min 8 chars)"
              value={form.password}
              onChange={handleChange}
              required
            />
            {strength && (
              <div className="password-strength">
                <div className="strength-bar">
                  <div className="strength-fill" style={{ width: strength.width, background: strength.color }} />
                </div>
                <span className="strength-label" style={{ color: strength.color }}>{strength.label}</span>
              </div>
            )}
          </div>
          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
            value={form.confirmPassword}
            onChange={handleChange}
            required
          />
          <button type="submit" disabled={loading}>
            {loading ? "Creating..." : "Signup"}
          </button>
        </form>

        <p className="auth-link">Already have an account? <Link to="/login">Login</Link></p>
      </div>
    </div>
  )
}

export default Signup
