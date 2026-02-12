import { useEffect, useState } from 'react';
import './LoadingScreen.css';

const phrases = [
  'Analyzing your ambition…',
  'Cross-referencing market data…',
  'Calculating probability…',
  'Generating reality check…',
];

function LoadingScreen() {
  const [phraseIndex, setPhraseIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setPhraseIndex((prev) => (prev + 1) % phrases.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="loading">
      <div className="loading__inner">
        <div className="loading__indicator">
          <div className="loading__bar"></div>
          <div className="loading__bar loading__bar--delay-1"></div>
          <div className="loading__bar loading__bar--delay-2"></div>
          <div className="loading__bar loading__bar--delay-3"></div>
          <div className="loading__bar loading__bar--delay-4"></div>
        </div>
        <p className="loading__text" key={phraseIndex}>
          {phrases[phraseIndex]}
        </p>
        <p className="loading__subtext">
          This may take a few seconds. We're being thorough.
        </p>
      </div>
    </div>
  );
}

export default LoadingScreen;
