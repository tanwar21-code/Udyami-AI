import { useRef } from 'react';
import { jsPDF } from 'jspdf';
import ShareButton from './ShareButton';
import './ResultsSection.css';

function ResultsSection({ data, onReset }) {
  const resultsRef = useRef(null);

  const getProbabilityColor = (score) => {
    if (score >= 60) return 'green';
    if (score >= 30) return 'yellow';
    return 'red';
  };

  const getRiskClass = (level) => {
    const map = { Low: 'low', Medium: 'medium', High: 'high' };
    return map[level] || 'high';
  };

  const handleDownloadPDF = () => {
    const doc = new jsPDF();
    const pageWidth = doc.internal.pageSize.getWidth();
    const margin = 20;
    const maxWidth = pageWidth - margin * 2;
    let y = 20;

    const addLine = (text, fontSize = 11, bold = false) => {
      doc.setFontSize(fontSize);
      doc.setFont('helvetica', bold ? 'bold' : 'normal');
      const lines = doc.splitTextToSize(text, maxWidth);
      // Check if we need a new page
      if (y + lines.length * (fontSize * 0.5) > 280) {
        doc.addPage();
        y = 20;
      }
      doc.text(lines, margin, y);
      y += lines.length * (fontSize * 0.5) + 4;
    };

    const addGap = (gap = 6) => { y += gap; };

    // Header
    addLine('Udyami AI - Career Analysis Report', 16, true);
    addLine(`Generated on: ${new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}`, 9);
    addGap(4);
    doc.setDrawColor(180);
    doc.line(margin, y, pageWidth - margin, y);
    addGap(8);

    // CSI Score
    addLine('Career Strength Index', 13, true);
    addLine(`Overall Score: ${data.csi_score} / 100`, 11);
    addGap(2);
    addLine('Breakdown:', 11, true);
    const b = data.csi_breakdown || {};
    addLine(`  Academic Weight: ${b.academic_weight || 0} / 25`);
    addLine(`  Coding Strength: ${b.coding_strength || 0} / 25`);
    addLine(`  Internship & Experience: ${b.internship_weight || 0} / 15`);
    addLine(`  Skill Alignment: ${b.skill_alignment || 0} / 15`);
    addLine(`  Portfolio Strength: ${b.portfolio_strength || 0} / 20`);
    addGap(4);

    // Probability & Risk
    addLine('Probability of Achieving Goal', 13, true);
    addLine(`${data.probability_score}%`);
    addGap(2);
    addLine('Risk Level', 13, true);
    addLine(data.risk_level || 'N/A');
    addGap(4);

    // Brutal Summary
    addLine('Summary', 13, true);
    addLine(data.brutal_summary || 'N/A');
    addGap(4);

    // Skill Gap
    addLine('Skill Gap Analysis', 13, true);
    if (data.skill_gap_analysis && data.skill_gap_analysis.length > 0) {
      data.skill_gap_analysis.forEach((gap, i) => {
        addLine(`${i + 1}. ${gap}`);
      });
    } else {
      addLine('No skill gaps identified.');
    }
    addGap(4);

    // Timeline
    addLine('Realistic Timeline', 13, true);
    addLine(data.realistic_timeline || 'N/A');
    addGap(4);

    // Backup Path
    addLine('Suggested Backup Path', 13, true);
    addLine(data.suggested_backup_path || 'N/A');

    doc.save('udyami-career-report.pdf');
  };

  const csiTotal =
    (data.csi_breakdown?.academic_weight || 0) +
    (data.csi_breakdown?.coding_strength || 0) +
    (data.csi_breakdown?.internship_weight || 0) +
    (data.csi_breakdown?.skill_alignment || 0) +
    (data.csi_breakdown?.portfolio_strength || 0);

  return (
    <section className="results section">
      <div className="container">
        <div className="results__header">
          <h2>Your Reality Report</h2>
          <p>The numbers don't lie. Here's where you stand.</p>
        </div>

        <div ref={resultsRef} className="results__content">
          {/* ─── CSI Score ─── */}
          <div className="results__card results__csi">
            <div className="results__card-header">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 20V10"/>
                <path d="M18 20V4"/>
                <path d="M6 20v-4"/>
              </svg>
              <h3>Career Strength Index</h3>
            </div>
            <div className="results__csi-score">
              <span className="results__csi-number">{data.csi_score}</span>
              <span className="results__csi-total">/100</span>
            </div>
            <div className="results__csi-breakdown">
              <div className="results__bar-item">
                <div className="results__bar-label">
                  <span>Academic Weight</span>
                  <span>{data.csi_breakdown?.academic_weight || 0}/25</span>
                </div>
                <div className="results__bar-track">
                  <div
                    className="results__bar-fill"
                    style={{ width: `${((data.csi_breakdown?.academic_weight || 0) / 25) * 100}%` }}
                  ></div>
                </div>
              </div>
              <div className="results__bar-item">
                <div className="results__bar-label">
                  <span>Coding Strength</span>
                  <span>{data.csi_breakdown?.coding_strength || 0}/25</span>
                </div>
                <div className="results__bar-track">
                  <div
                    className="results__bar-fill"
                    style={{ width: `${((data.csi_breakdown?.coding_strength || 0) / 25) * 100}%` }}
                  ></div>
                </div>
              </div>
              <div className="results__bar-item">
                <div className="results__bar-label">
                  <span>Internship & Experience</span>
                  <span>{data.csi_breakdown?.internship_weight || 0}/15</span>
                </div>
                <div className="results__bar-track">
                  <div
                    className="results__bar-fill"
                    style={{ width: `${((data.csi_breakdown?.internship_weight || 0) / 15) * 100}%` }}
                  ></div>
                </div>
              </div>
              <div className="results__bar-item">
                <div className="results__bar-label">
                  <span>Skill Alignment</span>
                  <span>{data.csi_breakdown?.skill_alignment || 0}/15</span>
                </div>
                <div className="results__bar-track">
                  <div
                    className="results__bar-fill"
                    style={{ width: `${((data.csi_breakdown?.skill_alignment || 0) / 15) * 100}%` }}
                  ></div>
                </div>
              </div>
              <div className="results__bar-item">
                <div className="results__bar-label">
                  <span>Portfolio Strength</span>
                  <span>{data.csi_breakdown?.portfolio_strength || 0}/20</span>
                </div>
                <div className="results__bar-track">
                  <div
                    className="results__bar-fill"
                    style={{ width: `${((data.csi_breakdown?.portfolio_strength || 0) / 20) * 100}%` }}
                  ></div>
                </div>
              </div>
            </div>
          </div>

          {/* ─── Probability & Risk Row ─── */}
          <div className="results__row">
            <div className="results__card results__probability">
              <div className="results__card-header">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10"/>
                  <polyline points="12 6 12 12 16 14"/>
                </svg>
                <h3>Probability Score</h3>
              </div>
              <div className={`results__probability-score results__probability-score--${getProbabilityColor(data.probability_score)}`}>
                {data.probability_score}%
              </div>
              <p className="results__probability-label">
                {data.probability_score >= 60
                  ? 'Achievable'
                  : data.probability_score >= 30
                    ? 'Challenging'
                    : 'Highly Unlikely'}
              </p>
            </div>

            <div className="results__card results__risk">
              <div className="results__card-header">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
                  <line x1="12" y1="9" x2="12" y2="13"/>
                  <line x1="12" y1="17" x2="12.01" y2="17"/>
                </svg>
                <h3>Risk Level</h3>
              </div>
              <div className={`badge badge--${getRiskClass(data.risk_level)} results__risk-badge`}>
                {data.risk_level}
              </div>
            </div>
          </div>

          {/* ─── Brutal Summary ─── */}
          <div className="results__card results__summary">
            <div className="results__card-header">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                <polyline points="14 2 14 8 20 8"/>
                <line x1="16" y1="13" x2="8" y2="13"/>
                <line x1="16" y1="17" x2="8" y2="17"/>
              </svg>
              <h3>Brutal Summary</h3>
            </div>
            <p className="results__summary-text">{data.brutal_summary}</p>
          </div>

          {/* ─── Skill Gap ─── */}
          <div className="results__card">
            <div className="results__card-header">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
              </svg>
              <h3>Skill Gap Analysis</h3>
            </div>
            <ul className="results__gap-list">
              {data.skill_gap_analysis?.map((gap, i) => (
                <li key={i} className="results__gap-item">
                  <span className="results__gap-bullet"></span>
                  {gap}
                </li>
              ))}
            </ul>
          </div>

          {/* ─── Timeline ─── */}
          <div className="results__card">
            <div className="results__card-header">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"/>
                <polyline points="12 6 12 12 16 14"/>
              </svg>
              <h3>Realistic Timeline</h3>
            </div>
            <p className="results__text">{data.realistic_timeline}</p>
          </div>

          {/* ─── Backup Path ─── */}
          <div className="results__card results__backup">
            <div className="results__card-header">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"/>
                <line x1="22" y1="12" x2="18" y2="12"/>
                <line x1="6" y1="12" x2="2" y2="12"/>
                <line x1="12" y1="6" x2="12" y2="2"/>
                <line x1="12" y1="22" x2="12" y2="18"/>
              </svg>
              <h3>Suggested Backup Path</h3>
            </div>
            <p className="results__text">{data.suggested_backup_path}</p>
          </div>

          <div className="results__actions">
            <ShareButton targetRef={resultsRef} />
            <button className="btn btn--outline results__download-btn" onClick={handleDownloadPDF}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                <polyline points="7 10 12 15 17 10"/>
                <line x1="12" y1="15" x2="12" y2="3"/>
              </svg>
              Download Report
            </button>
          </div>
        </div>

        <button className="btn btn--outline btn--full results__reset" onClick={onReset}>
          Start Over
        </button>
      </div>
    </section>
  );
}

export default ResultsSection;
