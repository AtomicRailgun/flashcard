import React from 'react';
import { Link } from 'react-router-dom';

const StudyPage: React.FC = () => {
  return (
    <div style={{ padding: '2rem', textAlign: 'center' }}>
      <h1>Study Mode</h1>
      <p>Select a category to start studying.</p>
      <Link to="/">Back to Home</Link>
    </div>
  );
};

export default StudyPage;

