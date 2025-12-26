import React from 'react';
import { Link } from 'react-router-dom';
import { ROUTES } from '../constants/routes';
import './HomePage.css';

/**
 * Home page component - Entry point of the application
 * Displays navigation options to different modes (Study, Quiz, Stats)
 */
const HomePage: React.FC = () => {
  return (
    <div className="home-page">
      <h1>Spanish Flashcards</h1>
      <p>Welcome! Choose a mode to start learning.</p>
      <nav className="home-nav">
        <Link to={ROUTES.STUDY} className="nav-button">
          Study Mode
        </Link>
        <Link to={ROUTES.QUIZ} className="nav-button">
          Quiz Mode
        </Link>
        <Link to={ROUTES.STATS} className="nav-button">
          Stats Page
        </Link>
      </nav>
    </div>
  );
};

export default HomePage;
