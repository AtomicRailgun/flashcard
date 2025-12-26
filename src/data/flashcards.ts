export type Category = 'animals' | 'food' | 'verbs';

export interface QuizData {
  type: 'multiple-choice' | 'fill-in-the-blank';
  options?: string[]; // Required for multiple-choice
}

export interface Flashcard {
  id: string;
  category: Category;
  spanish: string;
  english: string;
  quiz: QuizData;
}

export const flashcards: Flashcard[] = [
  // Animals
  {
    id: 'a1',
    category: 'animals',
    spanish: 'el gato',
    english: 'the cat',
    quiz: {
      type: 'multiple-choice',
      options: ['the dog', 'the house', 'the cat', 'the bird'],
    },
  },
  {
    id: 'a2',
    category: 'animals',
    spanish: 'el perro',
    english: 'the dog',
    quiz: {
      type: 'multiple-choice',
      options: ['the cat', 'the dog', 'the car', 'the mouse'],
    },
  },
  {
    id: 'a3',
    category: 'animals',
    spanish: 'el pájaro',
    english: 'the bird',
    quiz: {
      type: 'fill-in-the-blank',
    },
  },
  
  // Food
  {
    id: 'f1',
    category: 'food',
    spanish: 'la manzana',
    english: 'the apple',
    quiz: {
      type: 'multiple-choice',
      options: ['the banana', 'the apple', 'the orange', 'the grape'],
    },
  },
  {
    id: 'f2',
    category: 'food',
    spanish: 'el pan',
    english: 'the bread',
    quiz: {
      type: 'multiple-choice',
      options: ['the water', 'the milk', 'the bread', 'the cheese'],
    },
  },
  {
    id: 'f3',
    category: 'food',
    spanish: 'la leche',
    english: 'the milk',
    quiz: {
      type: 'fill-in-the-blank',
    },
  },

  // Verbs
  {
    id: 'v1',
    category: 'verbs',
    spanish: 'hablar',
    english: 'to speak',
    quiz: {
      type: 'multiple-choice',
      options: ['to eat', 'to sleep', 'to speak', 'to run'],
    },
  },
  {
    id: 'v2',
    category: 'verbs',
    spanish: 'comer',
    english: 'to eat',
    quiz: {
      type: 'multiple-choice',
      options: ['to drink', 'to eat', 'to walk', 'to play'],
    },
  },
  {
    id: 'v3',
    category: 'verbs',
    spanish: 'vivir',
    english: 'to live',
    quiz: {
      type: 'fill-in-the-blank',
    },
  },
];

