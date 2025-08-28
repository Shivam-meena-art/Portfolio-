// pages/contact.js
import Navbar from '../components/Navbar';

export default function Contact() {
  return (
    <div>
      <Navbar />
      <main
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          minHeight: "70vh",
          background: "#222",
          color: "#fff",
        }}
      >
        <div style={{ flex: 1, padding: "3rem" }}>
          <h1>Contact me to start a collaboration together</h1>
          <p>
            Email:{" "}
            <a href="mailto:shivam@example.com" style={{ color: "#7d45e4" }}>
              shivam@example.com
            </a>
          </p>
          <p>Location: India</p>
          <div style={{ marginTop: "2rem", display: "flex", gap: "1.5rem" }}>
            <a href="https://linkedin.com/" target="_blank" rel="noopener noreferrer">
              <img
                src="/images/linkedin.png"
                alt="LinkedIn"
                style={{ width: 150, height: 80 }}
              />
            </a>
            <a href="https://instagram.com/" target="_blank" rel="noopener noreferrer">
              <img
                src="/images/instagram.png"
                alt="Instagram"
                style={{ width: 150, height: 80 }}
              />
            </a>
            <a href="https://github.com/" target="_blank" rel="noopener noreferrer">
              <img
                src="/images/github.png"
                alt="GitHub"
                style={{ width: 150, height: 80 }}
              />
            </a>
          </div>
        </div>
        <div>
          <img
            src="/images/profile-photo.jpg"
            alt="Shivam Profile"
            style={{
              width: "500px",
              borderRadius: "12px",
              boxShadow: "0 4px 28px rgba(0,0,0,0.12)",
            }}
          />
        </div>
      </main>
      <footer
        style={{
          textAlign: "center",
          padding: "1rem",
          background: "#111",
          color: "#ccc",
        }}
      >
        Copyright © 2025 Shivam Meena
      </footer>
    </div>
  );
}
