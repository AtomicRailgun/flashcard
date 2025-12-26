import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { flashcards } from '../data/flashcards';
import type { Category } from '../data/flashcards';
import Flashcard from '../components/Flashcard';

const StudyPage: React.FC = () => {
  const { category } = useParams<{ category: string }>();
  const [currentIndex, setCurrentIndex] = useState(0);

  // Filter cards by category
  const cards = flashcards.filter((card) => card.category === category as Category);

  if (cards.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '2rem' }}>
        <h2>No cards found for category: {category}</h2>
        <Link to="/study">Back to Categories</Link>
      </div>
    );
  }

  const currentCard = cards[currentIndex];

  const handleNext = () => {
    if (currentIndex < cards.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  return (
    <div style={{ padding: '2rem', textAlign: 'center' }}>
      <h1>Study: {category?.toUpperCase()}</h1>
      <p>Card {currentIndex + 1} of {cards.length}</p>
      
      <Flashcard 
        key={currentCard.id} // Add key to force re-render on card change to reset flip state
        spanish={currentCard.spanish} 
        english={currentCard.english} 
      />

      <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem', justifyContent: 'center' }}>
        <button onClick={handlePrev} disabled={currentIndex === 0}>
          Previous
        </button>
        <button onClick={handleNext} disabled={currentIndex === cards.length - 1}>
          Next
        </button>
      </div>

      <div style={{ marginTop: '2rem' }}>
        <Link to="/study">Back to Categories</Link>
      </div>
    </div>
  );
};

export default StudyPage;
