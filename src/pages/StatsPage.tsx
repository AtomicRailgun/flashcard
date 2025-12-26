import React from 'react';
import { Link } from 'react-router-dom';
import { ROUTES } from '../constants/routes';
import './StatsPage.css';

/**
 * Statistics page component - Placeholder for statistics functionality
 * Will be implemented in Phase 5 of the project
 */
const StatsPage: React.FC = () => {
  return (
    <div className="stats-page">
      <h1>Statistics</h1>
      <p>Your progress will be shown here.</p>
      <Link to={ROUTES.HOME} className="back-link">
        Back to Home
      </Link>
    </div>
  );
};

export default StatsPage;
