import React, { useState } from 'react'
import FoodItem from './FoodItem'
import './TopRatedFoods.css'

const foodData = [
  {
    rank: 1,
    name: "Artisan Margherita",
    category: "Savory • Italian",
    winRate: 98,
    votes: "12.4k",
    status: "HOT",
    badge: "GOLD",
    image: "https://images.pexels.com/photos/35068608/pexels-photo-35068608.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
  },
  {
    rank: 2,
    name: "Berry Cheesecake",
    category: "Desserts • French",
    winRate: 94,
    votes: "10.1k",
    status: "STABLE",
    badge: "SILVER",
    image: "https://images.pexels.com/photos/33687987/pexels-photo-33687987.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
  },
  {
    rank: 3,
    name: "Premium Nigiri",
    category: "Savory • Japanese",
    winRate: 91,
    votes: "9.8k",
    status: "FALLING",
    badge: "BRONZE",
    image: "https://images.pexels.com/photos/2098143/pexels-photo-2098143.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
  },
  {
    rank: 4,
    name: "Truffle Burger",
    category: "Savory • American",
    winRate: 88,
    votes: "8.2k",
    status: "",
    badge: "",
    image: "https://images.pexels.com/photos/9698110/pexels-photo-9698110.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
  },
  {
    rank: 5,
    name: "Beef Tacos",
    category: "Savory • Mexican",
    winRate: 85,
    votes: "7.6k",
    status: "",
    badge: "",
    image: "https://images.pexels.com/photos/8448079/pexels-photo-8448079.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
  }
]

function TopRatedFoods() {
  const [activeTimeFilter, setActiveTimeFilter] = useState('All Time')
  const [activeCategoryFilter, setActiveCategoryFilter] = useState('All Categories')

  const timeFilters = ['All Time', 'This Month', 'Today']
  const categoryFilters = ['All Categories', 'Desserts', 'Savory', 'Street Food', 'Fine Dining']

  return (
    <section className="top-rated-foods">
      <header className="section-header">
        <h1 className="section-title">Top Rated Foods</h1>
        <p className="section-subtitle">
          The absolute champions of flavor as voted by our global community.
        </p>
      </header>

      <div className="filters">
        <div className="filter-group">
          {timeFilters.map(filter => (
            <button
              key={filter}
              className={`filter-btn ${activeTimeFilter === filter ? 'active' : ''}`}
              onClick={() => setActiveTimeFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>
        <div className="filter-group">
          {categoryFilters.map(filter => (
            <button
              key={filter}
              className={`filter-btn ${activeCategoryFilter === filter ? 'active' : ''}`}
              onClick={() => setActiveCategoryFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      <div className="food-list">
        <div className="food-list-header">
          <div className="header-rank">RANK</div>
          <div className="header-dish">DISH</div>
          <div className="header-win-rate">WIN RATE</div>
          <div className="header-stats">STATS</div>
          <div className="header-badge">BADGE</div>
        </div>
        
        {foodData.map(food => (
          <FoodItem key={food.rank} food={food} />
        ))}
      </div>

      <div className="view-all">
        <button className="view-all-btn">View All Top 100 Foods</button>
      </div>
    </section>
  )
}

export default TopRatedFoods
