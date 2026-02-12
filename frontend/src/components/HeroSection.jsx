import './HeroSection.css';

function HeroSection({ onCtaClick }) {
  return (
    <section className="hero">
      <div className="hero__inner container">
        <div className="hero__badge">Career Intelligence Engine</div>
        <h1 className="hero__headline">
          Stop Dreaming.<br />
          <span className="hero__headline--accent">Start Knowing.</span>
        </h1>
        <p className="hero__subheading">
          AI that tells you the brutal truth about your career goals.
          No sugarcoating. No motivational fluff. Just data.
        </p>
        <button className="btn btn--primary btn--lg hero__cta" onClick={onCtaClick}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10"/>
            <line x1="12" y1="8" x2="12" y2="12"/>
            <line x1="12" y1="16" x2="12.01" y2="16"/>
          </svg>
          Check My Reality
        </button>
        <div className="hero__footnote">
          Based on real Indian job market data. Not feelings.
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
