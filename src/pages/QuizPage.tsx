import React from 'react';
import { Link } from 'react-router-dom';
import { ROUTES } from '../constants/routes';
import './QuizPage.css';

/**
 * Quiz page component - Placeholder for quiz functionality
 * Will be implemented in Phase 4 of the project
 */
const QuizPage: React.FC = () => {
  return (
    <div className="quiz-page">
      <h1>Quiz Mode</h1>
      <p>Select a quiz category.</p>
      <Link to={ROUTES.HOME} className="back-link">
        Back to Home
      </Link>
    </div>
  );
};

export default QuizPage;
