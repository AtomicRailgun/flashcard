import React from 'react';
import { Link } from 'react-router-dom';

const StatsPage: React.FC = () => {
  return (
    <div style={{ padding: '2rem', textAlign: 'center' }}>
      <h1>Statistics</h1>
      <p>Your progress will be shown here.</p>
      <Link to="/">Back to Home</Link>
    </div>
  );
};

export default StatsPage;

