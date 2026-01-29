import React from 'react'
import './Header.css'

function Header() {
  return (
    <header className="header">
      <div className="header-content">
        <div className="logo-nav">
          <div className="logo">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <rect x="3" y="3" width="18" height="18" rx="2" fill="#ff8c42"/>
            </svg>
            <span className="logo-text">FoodBattle</span>
          </div>
          <nav className="nav">
            <a href="#" className="nav-link active">Leaderboards</a>
            <a href="#" className="nav-link">Battles</a>
            <a href="#" className="nav-link">Recent</a>
          </nav>
        </div>
        <div className="header-actions">
          <div className="search-container">
            <svg className="search-icon" width="20" height="20" viewBox="0 0 24 24" fill="none">
              <circle cx="11" cy="11" r="8" stroke="#999" strokeWidth="2"/>
              <path d="m21 21-4.35-4.35" stroke="#999" strokeWidth="2"/>
            </svg>
            <input 
              type="text" 
              placeholder="Search foods..." 
              className="search-input"
            />
          </div>
          <button className="sign-in-btn">Sign In</button>
        </div>
      </div>
    </header>
  )
}

export default Header
