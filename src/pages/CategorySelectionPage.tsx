import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import type { Category } from '../data/flashcards';

const CategorySelectionPage: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const mode = location.pathname.includes('quiz') ? 'quiz' : 'study';

  const categories: Category[] = ['animals', 'food', 'verbs'];

  const handleCategoryClick = (category: Category) => {
    navigate(`/${mode}/${category}`);
  };

  return (
    <div style={{ padding: '2rem', textAlign: 'center' }}>
      <h1>Select a Category</h1>
      <p>Choose a topic to {mode}:</p>
      <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', marginTop: '2rem' }}>
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => handleCategoryClick(category)}
            style={{ textTransform: 'capitalize', padding: '1rem 2rem', fontSize: '1.2rem' }}
          >
            {category}
          </button>
        ))}
      </div>
      <button 
        onClick={() => navigate('/')}
        style={{ marginTop: '2rem', background: 'transparent', border: '1px solid #666' }}
      >
        Back to Home
      </button>
    </div>
  );
};

export default CategorySelectionPage;

