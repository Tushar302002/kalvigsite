import React from "react";
import "./HeroSection.css";

function HeroSection() {
  return (
    <div className="hero-page">
      <img
        src="https://api.builder.io/api/v1/image/assets/TEMP/5a84f22453e24555f0fc0a8c1113bc2156097d16?width=2878"
        alt=""
        className="hero-background-image"
      />
      
      <nav className="navbar">
        <img
          src="https://api.builder.io/api/v1/image/assets/TEMP/cd7fdf1eb3c4312fc145de6371a9eb666d16db97?width=400"
          alt="Kalvig Logo"
          className="logo"
        />
        
        <div className="nav-links">
          <div className="nav-link">Home</div>
          <div className="nav-link">About</div>
          <div className="nav-link">Solutions</div>
          <div className="nav-link">Showcase</div>
          <div className="nav-link">Contact</div>
        </div>
        
        <div className="search-box">
          <input 
            type="text" 
            placeholder="I'am looking for..." 
            className="search-input"
          />
          <div className="search-icon-wrapper">
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg" className="search-icon">
              <path d="M16.6 18L10.3 11.7C9.8 12.1 9.225 12.4167 8.575 12.65C7.925 12.8833 7.23333 13 6.5 13C4.68333 13 3.14583 12.3708 1.8875 11.1125C0.629167 9.85417 0 8.31667 0 6.5C0 4.68333 0.629167 3.14583 1.8875 1.8875C3.14583 0.629167 4.68333 0 6.5 0C8.31667 0 9.85417 0.629167 11.1125 1.8875C12.3708 3.14583 13 4.68333 13 6.5C13 7.23333 12.8833 7.925 12.65 8.575C12.4167 9.225 12.1 9.8 11.7 10.3L18 16.6L16.6 18ZM6.5 11C7.75 11 8.8125 10.5625 9.6875 9.6875C10.5625 8.8125 11 7.75 11 6.5C11 5.25 10.5625 4.1875 9.6875 3.3125C8.8125 2.4375 7.75 2 6.5 2C5.25 2 4.1875 2.4375 3.3125 3.3125C2.4375 4.1875 2 5.25 2 6.5C2 7.75 2.4375 8.8125 3.3125 9.6875C4.1875 10.5625 5.25 11 6.5 11Z" fill="white" fillOpacity="0.35"/>
            </svg>
          </div>
        </div>

        <div className="mobile-menu-icon">
          <i className="ti ti-menu-2"></i>
        </div>
      </nav>

      <h1 className="hero-title">
        Transforming Ideas into Stunning Visual
      </h1>

      <p className="hero-description">
        We create exceptional designs that captivate, engage, and inspire.
        Let's bring your vision to life.
      </p>

      <div className="hero-buttons">
        <button className="btn-primary">
          Get Started
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="btn-icon">
            <g clipPath="url(#clip0_1_154)">
              <path d="M3.75793 11.3981C3.7602 11.715 3.86432 12.0228 4.0549 12.276C4.24549 12.5293 4.51245 12.7145 4.81636 12.8044L4.83512 12.81L12.1476 14.8575L14.1951 22.17L14.2007 22.1887C14.2908 22.4926 14.476 22.7595 14.7292 22.95C14.9824 23.1406 15.2901 23.2448 15.607 23.2472H15.6351C15.9459 23.2501 16.2496 23.155 16.5032 22.9754C16.7569 22.7958 16.9474 22.5409 17.0479 22.2469L23.1642 5.75718C23.1662 5.75232 23.1677 5.7473 23.1689 5.74218C23.2603 5.47671 23.2753 5.19091 23.2123 4.91731C23.1493 4.6437 23.0108 4.39326 22.8125 4.19449C22.6143 3.99572 22.3642 3.85658 22.0907 3.79292C21.8173 3.72925 21.5314 3.74361 21.2657 3.83436L21.2507 3.83905L4.75824 9.95718C4.45961 10.0593 4.20145 10.2541 4.02148 10.5134C3.84151 10.7726 3.74916 11.0826 3.75793 11.3981Z" fill="#007AFF"/>
            </g>
            <defs>
              <clipPath id="clip0_1_154">
                <rect width="24" height="24" fill="white"/>
              </clipPath>
            </defs>
          </svg>
        </button>
        <button className="btn-secondary">
          Contact Us
        </button>
      </div>
    </div>
  );
}

export default HeroSection;
