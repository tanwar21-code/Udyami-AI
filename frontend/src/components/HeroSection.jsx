import './HeroSection.css';

function HeroSection({ onCtaClick }) {
  return (
    <section className="hero">
      {/* Background Effects */}
      <div className="hero__glow hero__glow--1"></div>
      <div className="hero__glow hero__glow--2"></div>
      <div className="hero__grid"></div>

      <div className="hero__inner container">
        <div className="hero__badge">
          <span className="hero__badge-dot"></span>
          Career Intelligence Engine
        </div>

        <h1 className="hero__headline">
          Stop Dreaming.
          <br />
          <span className="gradient-text">Start Knowing.</span>
        </h1>

        <p className="hero__subheading">
          AI-powered career analysis that tells you the brutal truth.
          <br className="hero__br-desktop" />
          No sugarcoating. No motivational fluff. Just data.
        </p>

        <button className="hero__cta" onClick={onCtaClick}>
          <span className="hero__cta-text">Begin Analysis</span>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="5" y1="12" x2="19" y2="12"/>
            <polyline points="12 5 19 12 12 19"/>
          </svg>
        </button>

        <div className="hero__stats">
          <div className="hero__stat">
            <span className="hero__stat-number">100+</span>
            <span className="hero__stat-label">Data Points Analyzed</span>
          </div>
          <div className="hero__stat-divider"></div>
          <div className="hero__stat">
            <span className="hero__stat-number">Real</span>
            <span className="hero__stat-label">Market Intelligence</span>
          </div>
          <div className="hero__stat-divider"></div>
          <div className="hero__stat">
            <span className="hero__stat-number">Zero</span>
            <span className="hero__stat-label">Sugar Coating</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
