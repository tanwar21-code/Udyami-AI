import { useState } from 'react';
import HeroSection from './components/HeroSection';
import InputForm from './components/InputForm';
import LoadingScreen from './components/LoadingScreen';
import ResultsSection from './components/ResultsSection';
import './App.css';

const API_URL = 'https://udyami-ai.onrender.com';

function App() {
  const [appState, setAppState] = useState('idle'); // idle | form | loading | results | error
  const [results, setResults] = useState(null);
  const [error, setError] = useState('');

  const goToForm = () => {
    setAppState('form');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goToHero = () => {
    setAppState('idle');
    setError('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = async (formData) => {
    setAppState('loading');
    setError('');

    try {
      const res = await fetch(`${API_URL}/analyze`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.detail || `Server error (${res.status})`);
      }

      const data = await res.json();
      setResults(data);
      setAppState('results');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      setError(err.message || 'Something went wrong. Please try again.');
      setAppState('error');
    }
  };

  const handleReset = () => {
    setAppState('idle');
    setResults(null);
    setError('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="app">
      {/* Header */}
      <header className="app__header">
        <div className="container app__header-inner">
          <div className="app__logo" onClick={handleReset} style={{ cursor: 'pointer' }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 20V10"/>
              <path d="M18 20V4"/>
              <path d="M6 20v-4"/>
            </svg>
            <span>Udyamī AI</span>
          </div>
          {appState === 'form' && (
            <button className="btn btn--outline" onClick={goToHero} style={{ padding: '8px 20px', fontSize: '0.8125rem' }}>
              ← Back
            </button>
          )}
          {appState === 'results' && (
            <button className="btn btn--outline" onClick={handleReset} style={{ padding: '8px 20px', fontSize: '0.8125rem' }}>
              New Analysis
            </button>
          )}
        </div>
      </header>

      {/* Loading Overlay */}
      {appState === 'loading' && <LoadingScreen />}

      {/* ─── Page: Hero Landing ─── */}
      {appState === 'idle' && (
        <HeroSection onCtaClick={goToForm} />
      )}

      {/* ─── Page: Input Form ─── */}
      {(appState === 'form' || appState === 'error') && (
        <div className="page-form animate-page-in">
          <InputForm onSubmit={handleSubmit} />

          {appState === 'error' && (
            <div className="app__error container">
              <div className="app__error-card">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10"/>
                  <line x1="12" y1="8" x2="12" y2="12"/>
                  <line x1="12" y1="16" x2="12.01" y2="16"/>
                </svg>
                <p>{error}</p>
                <button className="btn btn--outline" onClick={() => setAppState('form')} style={{ marginTop: '12px', padding: '8px 20px', fontSize: '0.8125rem' }}>
                  Try Again
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ─── Page: Results ─── */}
      {appState === 'results' && results && (
        <ResultsSection data={results} onReset={handleReset} />
      )}

      {/* Footer */}
      <footer className="app__footer">
        <div className="container">
          <p>Udyamī AI &middot; Built for reality, not reassurance.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
