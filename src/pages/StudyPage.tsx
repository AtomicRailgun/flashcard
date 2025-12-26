import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { flashcards } from '../data/flashcards';
import { filterCardsByCategory, isValidCategory } from '../utils/flashcardUtils';
import { ROUTES } from '../constants/routes';
import Flashcard from '../components/Flashcard';
import './StudyPage.css';

/**
 * Study page component - Displays flashcards for a selected category
 * Allows users to navigate through cards and study Spanish vocabulary
 */
const StudyPage: React.FC = () => {
  const { category: categoryParam } = useParams<{ category: string }>();
  const [currentIndex, setCurrentIndex] = useState(0);

  // Validate and filter cards by category
  const category = categoryParam && isValidCategory(categoryParam) ? categoryParam : null;
  const cards = category ? filterCardsByCategory(flashcards, category) : [];

  // Reset index when category changes
  useEffect(() => {
    setCurrentIndex(0);
  }, [category]);

  // Handle invalid category
  if (!category || cards.length === 0) {
    return (
      <div className="study-page error-state">
        <h2>No cards found for category: {categoryParam || 'unknown'}</h2>
        <Link to={ROUTES.STUDY} className="back-link">
          Back to Categories
        </Link>
      </div>
    );
  }

  const currentCard = cards[currentIndex];

  /**
   * Handles navigation to the next card
   */
  const handleNext = () => {
    if (currentIndex < cards.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  /**
   * Handles navigation to the previous card
   */
  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  return (
    <div className="study-page">
      <h1>Study: {category.toUpperCase()}</h1>
      <p className="card-counter">
        Card {currentIndex + 1} of {cards.length}
      </p>

      <Flashcard
        key={currentCard.id}
        spanish={currentCard.spanish}
        english={currentCard.english}
      />

      <div className="navigation-buttons">
        <button onClick={handlePrev} disabled={currentIndex === 0}>
          Previous
        </button>
        <button onClick={handleNext} disabled={currentIndex === cards.length - 1}>
          Next
        </button>
      </div>

      <div className="back-section">
        <Link to={ROUTES.STUDY} className="back-link">
          Back to Categories
        </Link>
      </div>
    </div>
  );
};

export default StudyPage;
