import React, { useState } from 'react';
import './Flashcard.css';

interface FlashcardProps {
  spanish: string;
  english: string;
}

const Flashcard: React.FC<FlashcardProps> = ({ spanish, english }) => {
  const [isFlipped, setIsFlipped] = useState(false);

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
  };

  return (
    <div className={`flashcard ${isFlipped ? 'flipped' : ''}`} onClick={handleFlip}>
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

