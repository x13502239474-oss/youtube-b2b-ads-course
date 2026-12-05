import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { LearningProvider } from './store/useLearningStore';
import { useScrollRestoration } from './hooks/useScrollRestoration';
import { HomePage } from './pages/HomePage';
import { CatalogPage } from './pages/CatalogPage';
import { ChapterPage } from './pages/ChapterPage';
import { ChecklistPage } from './pages/ChecklistPage';
import { LearningHubPage } from './pages/LearningHubPage';

const AppRoutes: React.FC = () => {
  useScrollRestoration();

  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/catalog" element={<CatalogPage />} />
      <Route path="/chapter/:slug" element={<ChapterPage />} />
      <Route path="/checklist" element={<ChecklistPage />} />
      <Route path="/hub" element={<LearningHubPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export const App: React.FC = () => (
  <LearningProvider>
    <HashRouter>
      <AppRoutes />
    </HashRouter>
  </LearningProvider>
);

export default App;
