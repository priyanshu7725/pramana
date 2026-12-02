import React from 'react';
import { Sparkles, Play, ArrowRight, Puzzle, Award, BookOpen } from 'lucide-react';

/**
 * LandingHero Component
 * Kid-friendly hero section for Classes 1–3 introducing Pramana's
 * 24 interactive math puzzles, adaptive practice, and classrooms.
 */
export default function LandingHero({ onExplorePuzzles = () => {} }) {
  return (
    <section id="hero" className="landing-hero">
      <div className="landing-hero-grid">
        {/* Left Column: Heading & Value Proposition */}
        <div className="hero-content-col">
          <div className="hero-pill-badge">
            <Sparkles size={14} className="hero-pill-sparkle" />
            <span>Fun, Adaptive Math for Classes 1–3</span>
          </div>

          <h1 className="hero-heading">
            Make Math Fun Through <span className="hero-highlight">Play & Practice</span>
          </h1>

          <p className="hero-description">
            <strong>Pramana</strong> helps young learners build strong math foundations—from Addition and Multiplication to Fractions and Shapes. With <strong>24 interactive puzzle modules</strong>, fresh questions every time, and friendly hints, kids learn at their own pace without ever getting bored.
          </p>

          <div className="hero-cta-group">
            <button
              type="button"
              className="hero-btn-primary"
              onClick={onExplorePuzzles}
            >
              <Play size={16} style={{ marginRight: 6 }} />
              <span>Start Playing Now</span>
              <ArrowRight size={16} style={{ marginLeft: 6 }} />
            </button>
          </div>

          {/* Stats Counters */}
          <div className="hero-stats-row">
            <div className="hero-stat-card">
              <span className="hero-stat-number">24</span>
              <span className="hero-stat-label">Math Puzzles</span>
            </div>
            <div className="hero-stat-card">
              <span className="hero-stat-number">Classes 1–3</span>
              <span className="hero-stat-label">Focused Topics</span>
            </div>
            <div className="hero-stat-card">
              <span className="hero-stat-number">0</span>
              <span className="hero-stat-label">Repetition (Dynamic)</span>
            </div>
            <div className="hero-stat-card">
              <span className="hero-stat-number">100%</span>
              <span className="hero-stat-label">Kid-Friendly</span>
            </div>
          </div>
        </div>

        {/* Right Column: Visual Mascot & Floating Feature Badges */}
        <div className="landing-hero-visual">
          <div className="hero-mascot-container">
            <div className="hero-mascot-circle-bg" aria-hidden="true" />
            
            <img
              src="/logo.png"
              alt="Pramana Logo"
              className="hero-mascot-img"
              onError={(e) => {
                e.target.style.display = 'none';
              }}
            />

            {/* Minimalist Floating Feature Badges */}
            <div className="hero-floating-card hero-floating-card-1">
              <span className="hero-floating-icon"><Puzzle size={20} color="#e05a4a" /></span>
              <div>
                <span className="hero-floating-text">24 Math Puzzles</span>
                <span className="hero-floating-sub">Basic to advanced</span>
              </div>
            </div>

            <div className="hero-floating-card hero-floating-card-2">
              <span className="hero-floating-icon"><Award size={20} color="#e8864a" /></span>
              <div>
                <span className="hero-floating-text">Mastery Badges</span>
                <span className="hero-floating-sub">Earn Bronze, Silver & Gold</span>
              </div>
            </div>

            <div className="hero-floating-card hero-floating-card-3">
              <span className="hero-floating-icon"><BookOpen size={20} color="#8b5cf6" /></span>
              <div>
                <span className="hero-floating-text">Classrooms</span>
                <span className="hero-floating-sub">Teacher & student dashboards</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
