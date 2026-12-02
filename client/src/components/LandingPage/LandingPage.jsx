import React from 'react';
import LandingNavbar from './LandingNavbar';
import LandingHero from './LandingHero';
import WorkflowSection from './WorkflowSection';
import LandingFooter from './LandingFooter';
import './LandingPage.css';

/**
 * LandingPage Component
 * Simple, kid-friendly landing page for Pramana (Classes 1–3)
 * showcasing what is available in the frontend.
 */
export default function LandingPage({
  onExplorePuzzles = () => {},
  onSelectTopic = () => {},
  currentView = 'landing',
  onViewChange = () => {},
  theme = 'dark',
  toggleTheme = () => {},
}) {
  return (
    <div className="landing-container">
      {/* Ambient background glow orbs */}
      <div className="landing-ambient-bg" aria-hidden="true">
        <div className="landing-glow-circle-1" />
        <div className="landing-glow-circle-2" />
        <div className="landing-glow-circle-3" />
      </div>

      {/* Sticky Navigation Bar */}
      <LandingNavbar
        currentView={currentView}
        onViewChange={onViewChange}
        theme={theme}
        toggleTheme={toggleTheme}
      />

      {/* Hero Section */}
      <LandingHero onExplorePuzzles={onExplorePuzzles} />

      {/* Four-Stage Learner Workflow */}
      <WorkflowSection onExplorePuzzles={onExplorePuzzles} />

      {/* Footer */}
      <LandingFooter
        onExplorePuzzles={onExplorePuzzles}
        onSelectTopic={onSelectTopic}
      />
    </div>
  );
}
