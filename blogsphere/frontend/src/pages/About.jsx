import { Link } from "react-router-dom"

function About() {
  return (
    <div className="about-container">

      {/* HERO */}
      <div className="about-hero">
        <h1>About BlogSphere 🌐</h1>
        <p>A modern blogging platform built with passion and code</p>
      </div>

      {/* WHAT IS BLOGSPHERE */}
      <div className="about-card">
        <h2>📖 What is BlogSphere?</h2>
        <p>
          BlogSphere is a full-featured blogging platform where anyone can share their thoughts,
          ideas, and stories with the world. Whether you're into gaming, movies, sports, anime,
          or anything else — BlogSphere is your space to express yourself.
        </p>
        <p>
          Create your account, write your first blog, and join a growing community of writers
          and readers from all around!
        </p>
      </div>

      {/* FEATURES */}
      <div className="about-card">
        <h2>✨ Features</h2>
        <div className="about-features-grid">
          <div className="about-feature-box">
            <span>✍️</span>
            <h3>Create Blogs</h3>
            <p>Write and publish your blogs with image upload support</p>
          </div>
          <div className="about-feature-box">
            <span>💬</span>
            <h3>Comments</h3>
            <p>Engage with other readers through comments</p>
          </div>
          <div className="about-feature-box">
            <span>❤️</span>
            <h3>Likes</h3>
            <p>Show appreciation for blogs you love</p>
          </div>
          <div className="about-feature-box">
            <span>🔍</span>
            <h3>Search</h3>
            <p>Find blogs by title or filter by category</p>
          </div>
          <div className="about-feature-box">
            <span>👤</span>
            <h3>Profile</h3>
            <p>Manage your blogs and track your stats</p>
          </div>
          <div className="about-feature-box">
            <span>⚙️</span>
            <h3>Admin Panel</h3>
            <p>Full control over users and content</p>
          </div>
          <div className="about-feature-box">
            <span>🌙</span>
            <h3>Dark Mode</h3>
            <p>Easy on the eyes — switch anytime</p>
          </div>
          <div className="about-feature-box">
            <span>📸</span>
            <h3>Image Upload</h3>
            <p>Drag & drop images directly to your blogs</p>
          </div>
        </div>
      </div>

      {/* TECH STACK */}
      <div className="about-card">
        <h2>🛠️ Tech Stack</h2>
        <div className="about-tech-grid">
          <div className="about-tech-box">
            <span className="tech-icon">🍃</span>
            <span className="tech-name">MongoDB</span>
            <span className="tech-desc">Database</span>
          </div>
          <div className="about-tech-box">
            <span className="tech-icon">⚡</span>
            <span className="tech-name">Express.js</span>
            <span className="tech-desc">Backend Framework</span>
          </div>
          <div className="about-tech-box">
            <span className="tech-icon">⚛️</span>
            <span className="tech-name">React</span>
            <span className="tech-desc">Frontend Library</span>
          </div>
          <div className="about-tech-box">
            <span className="tech-icon">🟢</span>
            <span className="tech-name">Node.js</span>
            <span className="tech-desc">Runtime Environment</span>
          </div>
          <div className="about-tech-box">
            <span className="tech-icon">☁️</span>
            <span className="tech-name">Cloudinary</span>
            <span className="tech-desc">Image Hosting</span>
          </div>
          <div className="about-tech-box">
            <span className="tech-icon">🔐</span>
            <span className="tech-name">JWT</span>
            <span className="tech-desc">Authentication</span>
          </div>
        </div>
      </div>

      {/* CREATOR */}
      <div className="about-card about-creator-card">
        <h2>👨‍💻 Creator</h2>
        <div className="about-creator">
          <div className="creator-avatar">K</div>
          <div className="creator-info">
            <h3>Khush Upadhyay</h3>
            <p className="creator-title">Full Stack Developer</p>
            <p className="creator-bio">
              Engineering student passionate about building real-world web applications.
              BlogSphere is built with the MERN stack as a full-featured blogging platform. 🚀
            </p>
            <div className="creator-tags">
              <span>MERN Stack</span>
              <span>React</span>
              <span>Node.js</span>
              <span>MongoDB</span>
            </div>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="about-cta">
        <h2>Ready to start blogging? 🚀</h2>
        <p>Join BlogSphere today and share your story with the world!</p>
        <div className="about-cta-btns">
          <Link to="/signup" className="add-blog-btn">Get Started</Link>
          <Link to="/" className="about-explore-btn">Explore Blogs</Link>
        </div>
      </div>

    </div>
  )
}

export default About
