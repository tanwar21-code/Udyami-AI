import { useState } from 'react';
import './InputForm.css';

function InputForm({ onSubmit }) {
  const [formData, setFormData] = useState({
    college_type: '',
    college_name: '',
    college_tier: '',
    branch: '',
    cgpa: '',
    skills_level: '',
    internships: '',
    on_leetcode: false,
    contest_rating: '',
    problems_solved: '',
    global_ranking: '',
    target_role: '',
    target_salary: '',
    timeframe: '',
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
          <p>Fill in your profile. Every field matters. No shortcuts.</p>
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
              <div className="form__group">
                <label htmlFor="skills_level">Skills Level</label>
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
            </div>

            {/* LeetCode Toggle */}
            <div className="form__toggle-group">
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

          <button type="submit" className="btn btn--danger btn--full btn--lg form__submit">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
              <line x1="12" y1="9" x2="12" y2="13"/>
              <line x1="12" y1="17" x2="12.01" y2="17"/>
            </svg>
            Show Me The Truth
          </button>
        </form>
      </div>
    </section>
  );
}

export default InputForm;
