import type { Category, Flashcard } from '../data/flashcards';

/**
 * Filters flashcards by category
 * @param cards - Array of flashcards to filter
 * @param category - Category to filter by
 * @returns Filtered array of flashcards matching the category
 */
export const filterCardsByCategory = (
  cards: Flashcard[],
  category: Category
): Flashcard[] => {
  return cards.filter((card) => card.category === category);
};

/**
 * Validates if a string is a valid category
 * @param category - String to validate
 * @returns True if the string is a valid category, false otherwise
 */
export const isValidCategory = (category: string): category is Category => {
  return ['animals', 'food', 'verbs'].includes(category);
};

/**
 * Gets all available categories from the flashcards data
 * @param cards - Array of flashcards
 * @returns Array of unique categories
 */
export const getAvailableCategories = (cards: Flashcard[]): Category[] => {
  const categories = new Set<Category>();
  cards.forEach((card) => categories.add(card.category));
  return Array.from(categories).sort();
};

