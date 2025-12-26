import React from 'react';
import { Link } from 'react-router-dom';

const QuizPage: React.FC = () => {
  return (
    <div style={{ padding: '2rem', textAlign: 'center' }}>
      <h1>Quiz Mode</h1>
      <p>Select a quiz category.</p>
      <Link to="/">Back to Home</Link>
    </div>
  );
};

export default QuizPage;

