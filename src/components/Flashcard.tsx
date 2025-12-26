import React, { useState } from 'react';
import './Flashcard.css';

/**
 * Props for the Flashcard component
 */
interface FlashcardProps {
  /** Spanish word/phrase to display on the front of the card */
  spanish: string;
  /** English translation to display on the back of the card */
  english: string;
}

/**
 * Flashcard component - Displays a flipable card with Spanish and English text
 * Clicking the card flips it to reveal the translation
 */
const Flashcard: React.FC<FlashcardProps> = ({ spanish, english }) => {
  const [isFlipped, setIsFlipped] = useState(false);

  /**
   * Handles the flip interaction when the card is clicked
   */
  const handleFlip = () => {
    setIsFlipped(!isFlipped);
  };

  return (
    <div
      className={`flashcard ${isFlipped ? 'flipped' : ''}`}
      onClick={handleFlip}
      role="button"
      tabIndex={0}
      aria-label={isFlipped ? `English: ${english}` : `Spanish: ${spanish}`}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleFlip();
        }
      }}
    >
      <div className="flashcard-inner">
        <div className="flashcard-front">
          <h2>{spanish}</h2>
          <p className="hint">(Click to flip)</p>
        </div>
        <div className="flashcard-back">
          <h2>{english}</h2>
          <p className="hint">(Click to flip back)</p>
        </div>
      </div>
    </div>
  );
};

export default Flashcard;
