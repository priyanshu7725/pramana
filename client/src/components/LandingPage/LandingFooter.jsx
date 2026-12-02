import React from 'react';

export default function LandingFooter({
  onExplorePuzzles = () => {},
  onSelectTopic = () => {},
}) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="landing-footer">
      <div className="landing-footer-inner">
        <div className="footer-top-grid">
          {/* Brand Col */}
          <div className="footer-brand-col">
            <div className="footer-brand-header">
              <img
                src="/logo.png"
                alt="Pramana Logo"
                className="footer-brand-logo"
                onError={(e) => {
                  e.target.style.display = 'none';
                }}
              />
              <span className="footer-brand-title">Pramana</span>
            </div>

            <p className="footer-brand-desc">
              A kid-friendly, adaptive math learning platform for Classes 1–3 with 24 interactive puzzles, instant hints, and classroom dashboards.
            </p>

            <div className="footer-motto-quote">
              "Understand First. Test Later. Learn Better."
            </div>
          </div>

          {/* Quick Links Col */}
          <div>
            <h4 className="footer-col-title">Navigation</h4>
            <ul className="footer-links-list">
              <li>
                <button type="button" className="footer-link-btn" onClick={scrollToTop}>
                  Overview
                </button>
              </li>
              <li>
                <button type="button" className="footer-link-btn" onClick={onExplorePuzzles}>
                  Browse All 24 Puzzles
                </button>
              </li>
            </ul>
          </div>

          {/* Domains Col */}
          <div>
            <h4 className="footer-col-title">Topics (Classes 1–3)</h4>
            <ul className="footer-links-list">
              <li>
                <button type="button" className="footer-link-btn" onClick={() => onSelectTopic('addition')}>
                  Number Foundations
                </button>
              </li>
              <li>
                <button type="button" className="footer-link-btn" onClick={() => onSelectTopic('angles')}>
                  Shape & Space (Geometry)
                </button>
              </li>
              <li>
                <button type="button" className="footer-link-btn" onClick={() => onSelectTopic('sequences')}>
                  Patterns & Sequences
                </button>
              </li>
              <li>
                <button type="button" className="footer-link-btn" onClick={() => onSelectTopic('profitloss')}>
                  Everyday Maths
                </button>
              </li>
              <li>
                <button type="button" className="footer-link-btn" onClick={() => onSelectTopic('comic-addition')}>
                  Comic Addition
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom-bar">
          <div>
            © 2026 Pramana Platform. Built for curious young learners.
          </div>
        </div>
      </div>
    </footer>
  );
}
