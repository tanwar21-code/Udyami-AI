import { useState } from 'react';
import './InputForm.css';

function InputForm({ onSubmit }) {
  const [formData, setFormData] = useState({
    college_type: '',
    college_name: '',
    college_tier: '',
    branch: '',
    cgpa: '',
    skills: '',
    skills_level: '',
    internships: '',
    experience: '',
    on_leetcode: false,
    contest_rating: '',
    problems_solved: '',
    global_ranking: '',
    other_platforms: '',
    achievements: '',
    certificates: '',
    research_papers: '',
    projects: '',
    open_source_contributions: '',
    target_role: '',
    target_salary: '',
    timeframe: '',
    additional_details: '',
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const payload = {
      ...formData,
      cgpa: parseFloat(formData.cgpa) || 0,
      target_salary: parseInt(formData.target_salary) || 0,
      contest_rating: formData.on_leetcode ? parseInt(formData.contest_rating) || null : null,
      problems_solved: formData.on_leetcode ? parseInt(formData.problems_solved) || null : null,
      global_ranking: formData.on_leetcode && formData.global_ranking ? formData.global_ranking : null,
    };

    onSubmit(payload);
  };

  return (
    <section className="form-section section" id="form-section">
      <div className="container">
        <div className="form-section__header">
          <h2>Career Assessment</h2>
          <p>Complete your profile. The more detail you provide, the more accurate the analysis.</p>
        </div>

        <form className="form" onSubmit={handleSubmit}>
          {/* ─── Academic Info ─── */}
          <fieldset className="form__fieldset">
            <legend className="form__legend">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 10v6M2 10l10-5 10 5-10 5z"/>
                <path d="M6 12v5c3 3 10 3 12 0v-5"/>
              </svg>
              Academic Information
            </legend>

            <div className="form__grid">
              <div className="form__group">
                <label htmlFor="college_type">College Type</label>
                <select id="college_type" name="college_type" value={formData.college_type} onChange={handleChange} required>
                  <option value="" disabled>Select college type</option>
                  <option value="IIT">IIT</option>
                  <option value="NIT">NIT</option>
                  <option value="IIIT">IIIT</option>
                  <option value="VIT">VIT</option>
                  <option value="BITS">BITS</option>
                  <option value="OTHER">Other</option>
                </select>
              </div>

              <div className="form__group">
                <label htmlFor="college_name">College Name</label>
                <input
                  type="text"
                  id="college_name"
                  name="college_name"
                  placeholder="e.g. IIT Delhi"
                  value={formData.college_name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form__group">
                <label htmlFor="college_tier">College Tier</label>
                <select id="college_tier" name="college_tier" value={formData.college_tier} onChange={handleChange} required>
                  <option value="" disabled>Select tier</option>
                  <option value="Don't Know">Don't Know</option>
                  <option value="Tier 1">Tier 1</option>
                  <option value="Tier 2">Tier 2</option>
                  <option value="Tier 3">Tier 3</option>
                </select>
              </div>

              <div className="form__group">
                <label htmlFor="branch">Branch / Department</label>
                <input
                  type="text"
                  id="branch"
                  name="branch"
                  placeholder="e.g. Computer Science"
                  value={formData.branch}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form__group">
                <label htmlFor="cgpa">CGPA (out of 10)</label>
                <input
                  type="number"
                  id="cgpa"
                  name="cgpa"
                  placeholder="e.g. 7.5"
                  min="0"
                  max="10"
                  step="0.01"
                  value={formData.cgpa}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
          </fieldset>

          {/* ─── Skills & Experience ─── */}
          <fieldset className="form__fieldset">
            <legend className="form__legend">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="16 18 22 12 16 6"/>
                <polyline points="8 6 2 12 8 18"/>
              </svg>
              Skills & Experience
            </legend>

            <div className="form__grid">
              <div className="form__group form__group--full">
                <label htmlFor="skills">Technical Skills</label>
                <input
                  type="text"
                  id="skills"
                  name="skills"
                  placeholder="e.g. Python, React, TensorFlow, SQL, Docker"
                  value={formData.skills}
                  onChange={handleChange}
                />
              </div>

              <div className="form__group">
                <label htmlFor="skills_level">Overall Skills Level</label>
                <select id="skills_level" name="skills_level" value={formData.skills_level} onChange={handleChange} required>
                  <option value="" disabled>Select level</option>
                  <option value="Beginner">Beginner</option>
                  <option value="Intermediate">Intermediate</option>
                  <option value="Advanced">Advanced</option>
                </select>
              </div>

              <div className="form__group">
                <label htmlFor="internships">Number of Internships</label>
                <select id="internships" name="internships" value={formData.internships} onChange={handleChange} required>
                  <option value="" disabled>Select</option>
                  <option value="0">0</option>
                  <option value="1">1</option>
                  <option value="2+">2+</option>
                </select>
              </div>

              <div className="form__group form__group--full">
                <label htmlFor="experience">Work Experience (if any)</label>
                <textarea
                  id="experience"
                  name="experience"
                  placeholder="e.g. 6 months as Junior Developer at XYZ Corp, worked on backend APIs"
                  value={formData.experience}
                  onChange={handleChange}
                  rows="2"
                  className="form__textarea"
                />
              </div>
            </div>
          </fieldset>

          {/* ─── Coding Profiles ─── */}
          <fieldset className="form__fieldset">
            <legend className="form__legend">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="3" width="20" height="14" rx="2" ry="2"/>
                <line x1="8" y1="21" x2="16" y2="21"/>
                <line x1="12" y1="17" x2="12" y2="21"/>
              </svg>
              Coding Profiles
            </legend>

            {/* LeetCode Toggle */}
            <div className="form__toggle-group form__toggle-group--first">
              <label className="form__toggle-label">
                <input
                  type="checkbox"
                  name="on_leetcode"
                  checked={formData.on_leetcode}
                  onChange={handleChange}
                  className="form__checkbox"
                />
                <span className="form__toggle-switch"></span>
                <span>Are you on LeetCode?</span>
              </label>
            </div>

            {formData.on_leetcode && (
              <div className="form__grid form__leetcode-fields animate-fade-in">
                <div className="form__group">
                  <label htmlFor="contest_rating">Contest Rating</label>
                  <input
                    type="number"
                    id="contest_rating"
                    name="contest_rating"
                    placeholder="e.g. 1650"
                    value={formData.contest_rating}
                    onChange={handleChange}
                  />
                </div>

                <div className="form__group">
                  <label htmlFor="problems_solved">Total Problems Solved</label>
                  <input
                    type="number"
                    id="problems_solved"
                    name="problems_solved"
                    placeholder="e.g. 250"
                    value={formData.problems_solved}
                    onChange={handleChange}
                  />
                </div>

                <div className="form__group">
                  <label htmlFor="global_ranking">Global Ranking (if known)</label>
                  <input
                    type="text"
                    id="global_ranking"
                    name="global_ranking"
                    placeholder="e.g. 50000 or leave blank"
                    value={formData.global_ranking}
                    onChange={handleChange}
                  />
                </div>
              </div>
            )}

            <div className="form__group form__group--full" style={{ marginTop: '16px' }}>
              <label htmlFor="other_platforms">Other Coding Platforms</label>
              <textarea
                id="other_platforms"
                name="other_platforms"
                placeholder="e.g. CodeForces (Rating: 1400), HackerRank (5-star in Python)"
                value={formData.other_platforms}
                onChange={handleChange}
                rows="2"
                className="form__textarea"
              />
            </div>
          </fieldset>

          {/* ─── Achievements & Portfolio ─── */}
          <fieldset className="form__fieldset">
            <legend className="form__legend">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
              </svg>
              Achievements & Portfolio
            </legend>

            <div className="form__grid">
              <div className="form__group form__group--full">
                <label htmlFor="achievements">Achievements</label>
                <textarea
                  id="achievements"
                  name="achievements"
                  placeholder="e.g. Won Smart India Hackathon 2024, finalist at Google Code Jam"
                  value={formData.achievements}
                  onChange={handleChange}
                  rows="2"
                  className="form__textarea"
                />
              </div>

              <div className="form__group form__group--full">
                <label htmlFor="certificates">Certifications</label>
                <textarea
                  id="certificates"
                  name="certificates"
                  placeholder="e.g. AWS Certified Solutions Architect, Google TensorFlow Developer Certificate"
                  value={formData.certificates}
                  onChange={handleChange}
                  rows="2"
                  className="form__textarea"
                />
              </div>

              <div className="form__group form__group--full">
                <label htmlFor="projects">Projects</label>
                <textarea
                  id="projects"
                  name="projects"
                  placeholder="e.g. Built a real-time chat app with 500+ users, ML-based stock predictor with 80% accuracy"
                  value={formData.projects}
                  onChange={handleChange}
                  rows="2"
                  className="form__textarea"
                />
              </div>

              <div className="form__group form__group--full">
                <label htmlFor="research_papers">Published Research Papers</label>
                <textarea
                  id="research_papers"
                  name="research_papers"
                  placeholder="e.g. Paper on NLP-based sentiment analysis published in IEEE conference 2024"
                  value={formData.research_papers}
                  onChange={handleChange}
                  rows="2"
                  className="form__textarea"
                />
              </div>

              <div className="form__group form__group--full">
                <label htmlFor="open_source_contributions">Open Source Contributions</label>
                <textarea
                  id="open_source_contributions"
                  name="open_source_contributions"
                  placeholder="e.g. Contributor to TensorFlow (3 merged PRs), maintainer of an npm package with 1k+ downloads"
                  value={formData.open_source_contributions}
                  onChange={handleChange}
                  rows="2"
                  className="form__textarea"
                />
              </div>
            </div>
          </fieldset>

          {/* ─── Career Target ─── */}
          <fieldset className="form__fieldset">
            <legend className="form__legend">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"/>
                <circle cx="12" cy="12" r="6"/>
                <circle cx="12" cy="12" r="2"/>
              </svg>
              Career Target
            </legend>

            <div className="form__grid">
              <div className="form__group">
                <label htmlFor="target_role">Target Role</label>
                <input
                  type="text"
                  id="target_role"
                  name="target_role"
                  placeholder="e.g. AI Engineer"
                  value={formData.target_role}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form__group">
                <label htmlFor="target_salary">Target Annual Salary (INR)</label>
                <input
                  type="number"
                  id="target_salary"
                  name="target_salary"
                  placeholder="e.g. 2500000"
                  value={formData.target_salary}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form__group">
                <label htmlFor="timeframe">Time Frame</label>
                <select id="timeframe" name="timeframe" value={formData.timeframe} onChange={handleChange} required>
                  <option value="" disabled>Select timeframe</option>
                  <option value="1-2 years">1–2 Years</option>
                  <option value="3-5 years">3–5 Years</option>
                </select>
              </div>
            </div>
          </fieldset>

          {/* ─── Additional Details ─── */}
          <fieldset className="form__fieldset">
            <legend className="form__legend">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"/>
                <line x1="12" y1="16" x2="12" y2="12"/>
                <line x1="12" y1="8" x2="12.01" y2="8"/>
              </svg>
              Additional Details
            </legend>

            <div className="form__group form__group--full">
              <label htmlFor="additional_details">Anything else we should know?</label>
              <textarea
                id="additional_details"
                name="additional_details"
                placeholder="e.g. Currently preparing for GATE, relocating to Bangalore, have a strong network in fintech..."
                value={formData.additional_details}
                onChange={handleChange}
                rows="3"
                className="form__textarea"
              />
            </div>
          </fieldset>

          <button type="submit" className="btn btn--full btn--lg form__submit">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M2 12h3"/>
              <path d="M19 12h3"/>
              <path d="M12 2v3"/>
              <path d="M12 19v3"/>
              <circle cx="12" cy="12" r="7"/>
              <circle cx="12" cy="12" r="3"/>
            </svg>
            Run Career Analysis
          </button>
        </form>
      </div>
    </section>
  );
}

export default InputForm;
