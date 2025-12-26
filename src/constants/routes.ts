/**
 * Application route paths
 * Centralized route definitions to avoid magic strings throughout the codebase
 */
export const ROUTES = {
  HOME: '/',
  STUDY: '/study',
  STUDY_CATEGORY: (category: string) => `/study/${category}`,
  QUIZ: '/quiz',
  QUIZ_CATEGORY: (category: string) => `/quiz/${category}`,
  STATS: '/stats',
} as const;

/**
 * Application modes
 */
export const MODES = {
  STUDY: 'study',
  QUIZ: 'quiz',
} as const;

export type Mode = typeof MODES[keyof typeof MODES];

