import React from 'react'
import './FoodItem.css'

function FoodItem({ food }) {
  const getBadgeClass = (badge) => {
    switch (badge) {
      case 'GOLD': return 'badge-gold'
      case 'SILVER': return 'badge-silver'
      case 'BRONZE': return 'badge-bronze'
      default: return ''
    }
  }

  const getStatusClass = (status) => {
    switch (status) {
      case 'HOT': return 'status-hot'
      case 'FALLING': return 'status-falling'
      case 'STABLE': return 'status-stable'
      default: return ''
    }
  }

  return (
    <div className="food-item">
      <div className="food-rank">
        {food.rank < 10 ? `0${food.rank}` : food.rank}
      </div>
      
      <div className="food-info">
        <div className="food-image">
          <img src={food.image} alt={food.name} />
        </div>
        <div className="food-details">
          <h3 className="food-name">{food.name}</h3>
          <p className="food-category">{food.category}</p>
        </div>
      </div>
      
      <div className="win-rate">
        <div className="win-rate-text">{food.winRate}%</div>
        <div className="win-rate-bar">
          <div 
            className="win-rate-fill" 
            style={{ width: `${food.winRate}%` }}
          ></div>
        </div>
      </div>
      
      <div className="food-stats">
        <div className="votes">{food.votes}</div>
        <div className="votes-label">votes</div>
        {food.status && (
          <div className={`status ${getStatusClass(food.status)}`}>
            {food.status}
          </div>
        )}
      </div>
      
      <div className="food-badge">
        {food.badge && (
          <span className={`badge ${getBadgeClass(food.badge)}`}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
            </svg>
            {food.badge}
          </span>
        )}
        {!food.badge && (
          <button className="vote-btn">Vote</button>
        )}
      </div>
    </div>
  )
}

export default FoodItem
