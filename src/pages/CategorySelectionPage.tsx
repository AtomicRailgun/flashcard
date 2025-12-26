import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import type { Category } from '../data/flashcards';
import { flashcards } from '../data/flashcards';
import { ROUTES, MODES } from '../constants/routes';
import { getAvailableCategories } from '../utils/flashcardUtils';
import './CategorySelectionPage.css';

/**
 * Category selection page component
 * Allows users to select a category (animals, food, verbs) for study or quiz mode
 * The mode is determined by the current route path
 */
const CategorySelectionPage: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  
  // Determine mode based on current path
  const mode = location.pathname.includes(MODES.QUIZ) ? MODES.QUIZ : MODES.STUDY;
  
  // Get available categories from flashcards data
  const categories = getAvailableCategories(flashcards);

  /**
   * Handles category selection and navigates to the appropriate study/quiz page
   * @param category - Selected category
   */
  const handleCategoryClick = (category: Category) => {
    if (mode === MODES.QUIZ) {
      navigate(ROUTES.QUIZ_CATEGORY(category));
    } else {
      navigate(ROUTES.STUDY_CATEGORY(category));
    }
  };

  /**
   * Handles navigation back to home page
   */
  const handleBackToHome = () => {
    navigate(ROUTES.HOME);
  };

  return (
    <div className="category-selection">
      <h1>Select a Category</h1>
      <p>Choose a topic to {mode}:</p>
      <div className="category-buttons">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => handleCategoryClick(category)}
            className="category-button"
          >
            {category}
          </button>
        ))}
      </div>
      <button onClick={handleBackToHome} className="back-button">
        Back to Home
      </button>
    </div>
  );
};

export default CategorySelectionPage;
