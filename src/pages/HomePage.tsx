import React from 'react';
import { Link } from 'react-router-dom';
import './HomePage.css';

const HomePage: React.FC = () => {
  return (
    <div className="home-page">
      <h1>Spanish Flashcards</h1>
      <p>Welcome! Choose a mode to start learning.</p>
      <nav className="home-nav">
        <Link to="/study" className="nav-button">Study Mode</Link>
        <Link to="/quiz" className="nav-button">Quiz Mode</Link>
        <Link to="/stats" className="nav-button">Stats Page</Link>
      </nav>
    </div>
  );
};

export default HomePage;

