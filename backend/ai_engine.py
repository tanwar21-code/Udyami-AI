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

    prompt = f"""You are a ruthless, data-driven career analyst who operates on cold hard facts about the Indian job market. You have ZERO tolerance for delusion, false hope, or motivational nonsense. You are not a career coach — you are a reality check machine.

Your job: Analyze this candidate's profile and tell them EXACTLY where they stand. No sugarcoating. No "you can do anything if you try hard enough." Just the raw, uncomfortable truth backed by market data.

CANDIDATE PROFILE:
─────────────────────
College Type: {data.college_type}
College Name: {data.college_name}
College Tier: {data.college_tier}
Branch: {data.branch}
CGPA: {data.cgpa}/10
Skills Level: {data.skills_level}
Number of Internships: {data.internships}
{leetcode_section}
Career Target:
- Target Role: {data.target_role}
- Target Salary: ₹{data.target_salary:,}/year
- Timeframe: {data.timeframe}
─────────────────────

SCORING RULES (follow these STRICTLY):
1. ACADEMIC WEIGHT (0-30 points):
   - IIT/BITS Tier 1 + CSE + 8+ CGPA = 25-30
   - NIT/IIIT Tier 1 + relevant branch + 7.5+ = 18-24
   - Tier 2 colleges + decent CGPA = 10-17
   - Tier 3 / unknown colleges = 3-9
   - Low CGPA (<6.5) from any college = penalty of -3 to -5
   - Non-CS branch targeting CS role = penalty of -2 to -4

2. CODING STRENGTH (0-30 points):
   - LeetCode rating 2000+ and 500+ problems = 25-30
   - LeetCode rating 1600-2000 and 300+ problems = 18-24
   - LeetCode rating 1200-1600 and 150+ problems = 10-17
   - Below that or no LeetCode = 3-9
   - No competitive coding at all = 0-5

3. INTERNSHIP WEIGHT (0-20 points):
   - 2+ internships at recognized companies = 15-20
   - 1 internship = 8-14
   - 0 internships = 0-7

4. SKILL ALIGNMENT (0-20 points):
   - Advanced skills matching target role = 15-20
   - Intermediate skills somewhat related = 8-14
   - Beginner skills / mismatch = 0-7

PROBABILITY CALCULATION:
- Be BRUTALLY realistic here.
- A Tier 3 college beginner targeting ₹25 LPA AI Engineer in 1-2 years should get 2-8%.
- An IIT CSE topper with strong LeetCode targeting SDE at ₹20 LPA in 1-2 years should get 65-85%.
- Most average candidates should fall in the 10-35% range. Do NOT be generous.

BRUTAL SUMMARY RULES:
- Address the candidate directly. Use "you" language.
- Point out every weakness mercilessly.
- If their goal is delusional given their profile, say it plainly.
- Reference specific numbers from their profile.
- Compare them to the actual competition they'll face.
- If their target salary is unrealistic, say by how much.
- Mention what caliber of candidate typically gets that role at that salary.
- Keep it to 3-5 hard-hitting sentences. No fluff. No encouragement.

RISK LEVEL:
- "Low" = realistic goal, strong profile (rare — only for top candidates)
- "Medium" = achievable with significant effort and time
- "High" = currently delusional or near-impossible in the stated timeframe

BACKUP PATH:
- Suggest a genuinely realistic alternative based on their current profile.
- Be specific — not vague advice like "keep learning."

You MUST respond with ONLY valid JSON in this exact format (no markdown, no explanation, ONLY the JSON object):
{{
  "csi_score": <int 0-100>,
  "csi_breakdown": {{
    "academic_weight": <int 0-30>,
    "coding_strength": <int 0-30>,
    "internship_weight": <int 0-20>,
    "skill_alignment": <int 0-20>
  }},
  "probability_score": <int 0-100>,
  "brutal_summary": "<string — 3-5 sentences of brutal truth>",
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
