import React, { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { CursorProvider, useCursor } from './context/CursorContext';
import { DynamicBackground } from './components/DynamicBackground';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { ResearchPage } from './pages/ResearchPage';
import { WorkDetailPage, WorksPage } from './pages/WorksPage';
import { AcademicsPage } from './pages/AcademicsPage';
import { LabNotesPage } from './pages/LabNotesPage';
import { PeoplePage } from './pages/PeoplePage';
import { JoinUsPage } from './pages/JoinUsPage';

const RouteEffects: React.FC = () => {
  const { pathname, hash } = useLocation();
  const { resetCursor } = useCursor();

  useEffect(() => {
    if (hash) {
      const target = document.querySelector(hash);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        resetCursor();
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    resetCursor();
  }, [pathname, hash]);

  return null;
};

export const App: React.FC = () => {
  return (
    <BrowserRouter>
      <CursorProvider>
        <RouteEffects />
        <DynamicBackground />
        <div className="min-h-screen bg-transparent relative text-grey-900 flex flex-col">
          <Header />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/research" element={<ResearchPage />} />
              <Route path="/research/:slug" element={<ResearchPage />} />
              <Route path="/works" element={<WorksPage />} />
              <Route path="/works/:slug" element={<WorkDetailPage />} />
              <Route path="/academics" element={<AcademicsPage />} />
              <Route path="/lab-notes" element={<LabNotesPage />} />
              <Route path="/lab-notes/:slug" element={<LabNotesPage />} />
              <Route path="/people" element={<PeoplePage />} />
              <Route path="/join-us" element={<JoinUsPage />} />
              <Route path="*" element={<HomePage />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </CursorProvider>
    </BrowserRouter>
  );
};

export default App;
