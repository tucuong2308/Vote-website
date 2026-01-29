import React from 'react'
import './PickFavorite.css'

function PickFavorite() {
  return (
    <section className="pick-favorite">
      <div className="pick-favorite-content">
        <h2 className="pick-favorite-title">Pick Your Favorite!</h2>
        <p className="pick-favorite-description">
          Jump into an active battle and help your favorite food climb the ranks.
        </p>
        <button className="start-voting-btn">Start Voting</button>
      </div>
      <div className="pick-favorite-decoration">
        <div className="decoration-circle decoration-circle-1"></div>
        <div className="decoration-circle decoration-circle-2"></div>
        <div className="decoration-circle decoration-circle-3"></div>
      </div>
    </section>
  )
}

export default PickFavorite
