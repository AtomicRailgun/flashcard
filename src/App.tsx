import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import CategorySelectionPage from './pages/CategorySelectionPage';
import StudyPage from './pages/StudyPage';
import QuizPage from './pages/QuizPage';
import StatsPage from './pages/StatsPage';
import { ROUTES } from './constants/routes';
import './App.css';

/**
 * Main App component that sets up routing for the flashcard application
 * Routes are defined using centralized constants to avoid magic strings
 */
function App() {
  return (
    <Router>
      <Routes>
        <Route path={ROUTES.HOME} element={<HomePage />} />
        <Route path={ROUTES.STUDY} element={<CategorySelectionPage />} />
        <Route path={`${ROUTES.STUDY}/:category`} element={<StudyPage />} />
        <Route path={ROUTES.QUIZ} element={<CategorySelectionPage />} />
        <Route path={`${ROUTES.QUIZ}/:category`} element={<QuizPage />} />
        <Route path={ROUTES.STATS} element={<StatsPage />} />
      </Routes>
    </Router>
  );
}

export default App;
