import React from 'react'
import './RisingStars.css'

const risingStarsData = [
  {
    name: "Acai Bowl",
    velocity: "+24%",
    image: "https://images.pexels.com/photos/2173772/pexels-photo-2173772.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
  },
  {
    name: "Golden Latte",
    velocity: "+18%",
    image: "https://images.pexels.com/photos/28052358/pexels-photo-28052358.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
  },
  {
    name: "Tonkotsu Ramen",
    velocity: "+15%",
    image: "https://images.pexels.com/photos/29989995/pexels-photo-29989995.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
  }
]

function RisingStars() {
  return (
    <section className="rising-stars">
      <header className="rising-stars-header">
        <div className="rising-stars-icon">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" fill="#ff8c42"/>
          </svg>
        </div>
        <div>
          <h2 className="rising-stars-title">RISING STARS</h2>
          <p className="rising-stars-subtitle">Foods gaining popularity this week</p>
        </div>
      </header>

      <div className="rising-stars-list">
        {risingStarsData.map((item, index) => (
          <div key={index} className="rising-star-item">
            <div className="rising-star-image">
              <img src={item.image} alt={item.name} />
            </div>
            <div className="rising-star-info">
              <h3 className="rising-star-name">{item.name}</h3>
              <div className="rising-star-velocity">{item.velocity} velocity</div>
            </div>
            <div className="rising-star-arrow">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M7 14l5-5 5 5" stroke="#10b981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
          </div>
        ))}
      </div>

      <div className="nominate-section">
        <button className="nominate-btn">Nominate a New Food</button>
      </div>
    </section>
  )
}

export default RisingStars
