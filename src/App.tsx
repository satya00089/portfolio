import React from "react";
import { useEffect } from "react";
import { HashRouter as Router, Routes, Route, useLocation } from "react-router-dom";

import PortfolioPage from "./pages/PortfolioPage";
import ResumePage from "./pages/ResumePage";
import CaseStudyPage from "./pages/CaseStudyPage";
import FieldNotesPage from "./pages/FieldNotesPage";

function RouteFocusAfterGuidedChat() {
  const location = useLocation();
  useEffect(() => {
    const state = location.state as { focusAfterGuidedChat?: boolean } | null;
    if (!state?.focusAfterGuidedChat) return;
    const frame = requestAnimationFrame(() => {
      const target = document.querySelector<HTMLElement>("main h1, main h2, main");
      if (!target) return;
      if (!target.hasAttribute("tabindex")) target.tabIndex = -1;
      target.focus({ preventScroll: true });
    });
    return () => cancelAnimationFrame(frame);
  }, [location.key, location.state]);
  return null;
}

const App: React.FC = () => {
  return (
    <Router>
      <div className="min-h-screen scroll-smooth">
        <RouteFocusAfterGuidedChat />
        <Routes>
          <Route path="/" element={<PortfolioPage />} />
          <Route path="/resume" element={<ResumePage />} />
          <Route path="/work/:slug" element={<CaseStudyPage />} />
          <Route path="/notes" element={<FieldNotesPage />} />
          <Route path="/notes/:slug" element={<FieldNotesPage />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;
