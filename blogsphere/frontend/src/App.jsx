import { Routes, Route } from "react-router-dom"
import { useState, useEffect } from "react"
import { useLocation } from "react-router-dom"
import Navbar from "./components/Navbar"
import Footer from "./components/Footer"
import Home from "./pages/Home"
import SingleBlog from "./pages/SingleBlog"
import Dashboard from "./pages/Dashboard"
import CreateBlog from "./pages/CreateBlog"
import Login from "./pages/Login"
import Signup from "./pages/Signup"
import Profile from "./pages/Profile"
import AdminPanel from "./pages/AdminPanel"
import About from "./pages/About"

function PageLoader() {
  return (
    <div style={{
      position: "fixed", top: 0, left: 0, width: "100%", height: "100%",
      display: "flex", alignItems: "center", justifyContent: "center",
      background: "rgba(0,0,0,0.15)", zIndex: 9999, backdropFilter: "blur(2px)"
    }}>
      <div style={{
        width: "50px", height: "50px", border: "4px solid rgba(255,255,255,0.3)",
        borderTop: "4px solid #6366f1", borderRadius: "50%",
        animation: "spin 0.8s linear infinite"
      }} />
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  )
}

function AppContent() {
  const [loading, setLoading] = useState(false)
  const location = useLocation()

  useEffect(() => {
    setLoading(true)
    const timer = setTimeout(() => setLoading(false), 500)
    return () => clearTimeout(timer)
  }, [location.pathname])

  return (
    <>
      {loading && <PageLoader />}
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/blog/:id" element={<SingleBlog />} />
        <Route path="/create" element={<CreateBlog />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/admin" element={<AdminPanel />} />
        <Route path="/about" element={<About />} />
      </Routes>
      <Footer />
    </>
  )
}

function App() {
  return <AppContent />
}

export default App