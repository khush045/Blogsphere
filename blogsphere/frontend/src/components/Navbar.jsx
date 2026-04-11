import { useState, useEffect } from "react"
import { Link, useNavigate } from "react-router-dom"
import { useBlog } from "../Context/BlogContext"
import logo from "../assets/logo.png"

const THEMES = [
  { key: "light",  label: "☀️ Light",   body: ""             },
  { key: "dark",   label: "🌙 Dark",    body: "dark"         },
  { key: "glass",  label: "💜 Glass",   body: "theme-glass"  },
  { key: "cyber",  label: "⚡ Cyber",   body: "theme-cyber"  },
  { key: "ocean",  label: "🌊 Ocean",   body: "theme-ocean"  },
  { key: "sunset", label: "🌅 Sunset",  body: "theme-sunset" },
  { key: "forest", label: "🌿 Forest",  body: "theme-forest" },
  { key: "bold",   label: "🎨 Bold",    body: "theme-bold"   },
]

const ALL_BODY_CLASSES = THEMES.map(t => t.body).filter(Boolean)

function Navbar() {
  const { user, logout } = useBlog()
  const navigate = useNavigate()
  const [themeIndex, setThemeIndex] = useState(0)

  useEffect(() => {
    const saved = localStorage.getItem("themeIndex")
    if (saved !== null) {
      const idx = parseInt(saved)
      setThemeIndex(idx)
      applyTheme(idx)
    }
  }, [])

  const applyTheme = (idx) => {
    ALL_BODY_CLASSES.forEach(cls => document.body.classList.remove(cls))
    const cls = THEMES[idx].body
    if (cls) document.body.classList.add(cls)
  }

  const cycleTheme = () => {
    const next = (themeIndex + 1) % THEMES.length
    setThemeIndex(next)
    applyTheme(next)
    localStorage.setItem("themeIndex", next)
  }

  const handleLogout = () => {
    logout()
    navigate("/login")
  }

  const nextTheme = THEMES[(themeIndex + 1) % THEMES.length]

  return (
    <nav className="navbar">
      <div className="logo">
        <Link to="/"><img src={logo} className="logo-img" alt="BlogSphere" /></Link>
      </div>

      <div className="nav-links">
        <Link to="/" className="nav-item">Home</Link>
        <Link to="/about" className="nav-item">About</Link>

        {user ? (
          <>
            {user.isAdmin && (
              <Link to="/admin" className="nav-item nav-admin">⚙️ Admin</Link>
            )}
            <Link to="/dashboard" className="nav-item">Dashboard</Link>
            <Link to="/create" className="nav-item">Create Blog</Link>
            <Link to="/profile" className="nav-item nav-profile">👤 {user.username}</Link>
            <button className="nav-item logout-btn" onClick={handleLogout}>🚪 Logout</button>
          </>
        ) : (
          <>
            <Link to="/login" className="nav-item">Login</Link>
            <Link to="/signup" className="nav-item nav-signup">Signup</Link>
          </>
        )}

        <button className="theme-btn" onClick={cycleTheme} title={`Switch to ${nextTheme.label}`}>
          {nextTheme.label}
        </button>
      </div>
    </nav>
  )
}

export default Navbar
