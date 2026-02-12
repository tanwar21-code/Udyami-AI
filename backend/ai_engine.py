import os
import threading
from dotenv import load_dotenv
from openai import OpenAI
from models import CareerInput
from utils import extract_json_from_response, sanitize_analysis


# Load environment variables
load_dotenv(dotenv_path=os.path.join(os.path.dirname(__file__), ".env.local"))

# ─── API Key Pool with Round-Robin ───
_api_keys = []

_key1 = os.getenv("HF_TOKEN")
_key2 = os.getenv("HF_TOKEN2")

if _key1 and _key1 != "your_huggingface_token_here":
    _api_keys.append(_key1)
if _key2 and _key2 != "your_huggingface_token_here":
    _api_keys.append(_key2)

_key_index = 0
_key_lock = threading.Lock()


def _get_next_key() -> str:
    """Thread-safe round-robin key selection."""
    global _key_index
    if not _api_keys:
        raise ValueError(
            "No HF tokens configured. Add HF_TOKEN and/or HF_TOKEN2 to backend/.env.local"
        )
    with _key_lock:
        key = _api_keys[_key_index % len(_api_keys)]
        _key_index += 1
    return key


def _build_prompt(data: CareerInput) -> str:
    """Build the brutally honest analysis prompt."""

    leetcode_section = ""
    if data.on_leetcode:
        leetcode_section = f"""
LeetCode Profile:
- Contest Rating: {data.contest_rating or 'Not provided'}
- Problems Solved: {data.problems_solved or 'Not provided'}
- Global Ranking: {data.global_ranking or 'Not provided'}
"""
    else:
        leetcode_section = "LeetCode Profile: Not on LeetCode (this itself is a red flag if targeting a tech role)."

    other_platforms = data.other_platforms.strip() if data.other_platforms else "None mentioned"
    achievements = data.achievements.strip() if data.achievements else "None mentioned"
    certificates = data.certificates.strip() if data.certificates else "None mentioned"
    research_papers = data.research_papers.strip() if data.research_papers else "None"
    projects = data.projects.strip() if data.projects else "None mentioned"
    open_source = data.open_source_contributions.strip() if data.open_source_contributions else "None"
    skills = data.skills.strip() if data.skills else "Not specified"
    experience = data.experience.strip() if data.experience else "No work experience"
    additional = data.additional_details.strip() if data.additional_details else "None"

    prompt = f"""You are a ruthless, data-driven career analyst who operates on cold hard facts about the Indian job market. You have ZERO tolerance for delusion, false hope, or motivational nonsense. You are not a career coach — you are a reality check machine.

Your job: Analyze this candidate's COMPLETE profile and tell them EXACTLY where they stand. No sugarcoating. No "you can do anything if you try hard enough." Just the raw, uncomfortable truth backed by market data.

CANDIDATE PROFILE:
═══════════════════════════════════
ACADEMIC BACKGROUND:
- College Type: {data.college_type}
- College Name: {data.college_name}
- College Tier: {data.college_tier}
- Branch: {data.branch}
- CGPA: {data.cgpa}/10

SKILLS & EXPERIENCE:
- Technical Skills: {skills}
- Skills Level: {data.skills_level}
- Number of Internships: {data.internships}
- Work Experience: {experience}

CODING PROFILES:
{leetcode_section}
- Other Platforms: {other_platforms}

ACHIEVEMENTS & PORTFOLIO:
- Achievements: {achievements}
- Certificates: {certificates}
- Research Papers: {research_papers}
- Projects: {projects}
- Open Source Contributions: {open_source}

CAREER TARGET:
- Target Role: {data.target_role}
- Target Salary: ₹{data.target_salary:,}/year
- Timeframe: {data.timeframe}

ADDITIONAL CONTEXT:
{additional}
═══════════════════════════════════

SCORING RULES (follow these STRICTLY — total must equal 100):

1. ACADEMIC WEIGHT (0-25 points):
   - IIT/BITS Tier 1 + CSE + 8+ CGPA = 20-25
   - NIT/IIIT Tier 1 + relevant branch + 7.5+ = 14-19
   - Tier 2 colleges + decent CGPA = 8-13
   - Tier 3 / unknown colleges = 2-7
   - Low CGPA (<6.5) from any college = penalty of -2 to -4
   - Non-CS branch targeting CS role = penalty of -2 to -3

2. CODING STRENGTH (0-25 points):
   - LeetCode rating 2000+ and 500+ problems = 20-25
   - LeetCode rating 1600-2000 and 300+ problems = 14-19
   - LeetCode rating 1200-1600 and 150+ problems = 8-13
   - Below that or no LeetCode = 2-7
   - No competitive coding at all = 0-4
   - Factor in other platforms (CodeForces, HackerRank, etc.) as bonus if strong

3. INTERNSHIP & EXPERIENCE WEIGHT (0-15 points):
   - 2+ internships at recognized companies or real work experience = 11-15
   - 1 internship = 6-10
   - 0 internships and no work experience = 0-5

4. SKILL ALIGNMENT (0-15 points):
   - Advanced skills directly matching target role = 11-15
   - Intermediate skills somewhat related = 6-10
   - Beginner skills / mismatch with target role = 0-5
   - Factor in specific skills listed and their relevance to the target role

5. PORTFOLIO STRENGTH (0-20 points):
   - Strong projects + research papers + open source + certs = 16-20
   - Good projects + some certs or open source = 10-15
   - Basic projects, no papers/OSS = 5-9
   - Nothing significant = 0-4
   - Published research papers in relevant field = significant bonus
   - Meaningful open source contributions = bonus of 2-4
   - Relevant industry certifications = bonus of 1-3
   - Hackathon wins / competition achievements = bonus of 1-3

PROBABILITY CALCULATION:
- Be BRUTALLY realistic here.
- A Tier 3 college beginner with no projects targeting ₹25 LPA AI Engineer in 1-2 years should get 2-8%.
- An IIT CSE topper with strong LeetCode, good projects, and papers targeting SDE at ₹20 LPA should get 65-85%.
- Most average candidates should fall in the 10-35% range. Do NOT be generous.
- Having strong projects, research papers, and open source can significantly boost probability for candidates from lower-tier colleges.

BRUTAL SUMMARY RULES:
- Address the candidate directly. Use "you" language.
- Point out every weakness mercilessly.
- If their goal is delusional given their profile, say it plainly.
- Reference specific numbers and details from their profile.
- Compare them to the actual competition they'll face.
- If their target salary is unrealistic, say by how much.
- Mention what caliber of candidate typically gets that role at that salary.
- Acknowledge strengths if they exist, but don't sugarcoat weaknesses.
- If they have impressive projects/papers/OSS but weak academics, mention both sides.
- Keep it to 4-6 hard-hitting sentences. No fluff. No encouragement.

RISK LEVEL:
- "Low" = realistic goal, strong profile (rare — only for top candidates)
- "Medium" = achievable with significant effort and time
- "High" = currently delusional or near-impossible in the stated timeframe

BACKUP PATH:
- Suggest a genuinely realistic alternative based on their COMPLETE current profile.
- Be specific — not vague advice like "keep learning."
- Factor in their existing skills, projects, and experience when suggesting alternatives.

You MUST respond with ONLY valid JSON in this exact format (no markdown, no explanation, ONLY the JSON object):
{{
  "csi_score": <int 0-100>,
  "csi_breakdown": {{
    "academic_weight": <int 0-25>,
    "coding_strength": <int 0-25>,
    "internship_weight": <int 0-15>,
    "skill_alignment": <int 0-15>,
    "portfolio_strength": <int 0-20>
  }},
  "probability_score": <int 0-100>,
  "brutal_summary": "<string — 4-6 sentences of brutal truth>",
  "skill_gap_analysis": ["<gap1>", "<gap2>", "<gap3>", ...],
  "realistic_timeline": "<string — honest timeline assessment>",
  "risk_level": "<Low|Medium|High>",
  "suggested_backup_path": "<string — specific backup suggestion>"
}}"""

    return prompt


async def analyze_career(data: CareerInput) -> dict:
    """Send candidate data to Hugging Face via OpenAI-compatible router.
    Uses round-robin key rotation across available API keys."""

    api_key = _get_next_key()

    client = OpenAI(
        base_url="https://router.huggingface.co/v1",
        api_key=api_key,
    )

    prompt = _build_prompt(data)

    completion = client.chat.completions.create(
        model="Qwen/Qwen2.5-Coder-32B-Instruct",
        messages=[
            {
                "role": "system",
                "content": "You are a brutally honest career analyst. You MUST respond with ONLY valid JSON. No markdown, no explanation, no code fences — just the raw JSON object.",
            },
            {
                "role": "user",
                "content": prompt,
            },
        ],
        max_tokens=2048,
        temperature=0.7,
    )

    raw_text = completion.choices[0].message.content
    parsed = extract_json_from_response(raw_text)
    sanitized = sanitize_analysis(parsed)

    return sanitized
