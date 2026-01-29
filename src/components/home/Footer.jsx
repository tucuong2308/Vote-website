import React from 'react'
import './Footer.css'

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-left">
          <div className="footer-logo">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <rect x="3" y="3" width="18" height="18" rx="2" fill="#ff8c42"/>
            </svg>
            <span>FoodBattle © 2025</span>
          </div>
        </div>
        <nav className="footer-nav">
          <a href="#" className="footer-link">How it works</a>
          <a href="#" className="footer-link">Submit a Food</a>
          <a href="#" className="footer-link">Privacy</a>
          <a href="#" className="footer-link">Terms</a>
        </nav>
        <div className="footer-right">
          <button className="share-btn">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M18 8a3 3 0 1 0-6 0v8a3 3 0 1 0 6 0V8z" stroke="currentColor" strokeWidth="2"/>
              <path d="M6 12a3 3 0 1 0 6 0V4a3 3 0 1 0-6 0v8z" stroke="currentColor" strokeWidth="2"/>
            </svg>
          </button>
        </div>
      </div>
    </footer>
  )
}

export default Footer
