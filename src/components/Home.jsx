import React from "react";
import Header from "./home/Header";
import TopRatedFoods from "./home/TopRatedFoods";
import RisingStars from "./home/RisingStars";
import PickFavorite from "./home/PickFavorite";
import Footer from "./home/Footer";
import "./Home.css";

function Home() {
  return (
    <div className="home-container">
      <Header />
      <main className="main-content">
        <div className="content-wrapper">
          <TopRatedFoods />
          <aside className="sidebar">
            <RisingStars />
            <PickFavorite />
          </aside>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default Home;
