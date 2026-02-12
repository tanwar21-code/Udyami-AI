from pydantic import BaseModel, Field
from typing import Optional, List


class CareerInput(BaseModel):
    # Academic Info
    college_type: str = Field(..., description="Type of college: IIT, NIT, IIIT, VIT, BITS, OTHER")
    college_name: str = Field(..., description="Name of the college")
    college_tier: str = Field(..., description="Tier of the college: Tier 1, Tier 2, Tier 3, Don't Know")
    branch: str = Field(..., description="Branch / Department")
    cgpa: float = Field(..., ge=0, le=10, description="CGPA on a 10-point scale")

    # Skills & Experience
    skills: str = Field(default="", description="Technical skills the user has")
    skills_level: str = Field(..., description="Skill level: Beginner, Intermediate, Advanced")
    internships: str = Field(..., description="Number of internships: 0, 1, 2+")
    experience: str = Field(default="", description="Work experience details if any")

    # Coding Profiles
    on_leetcode: bool = Field(default=False, description="Whether the user is on LeetCode")
    contest_rating: Optional[int] = Field(default=None, description="LeetCode contest rating")
    problems_solved: Optional[int] = Field(default=None, description="Total LeetCode problems solved")
    global_ranking: Optional[str] = Field(default=None, description="LeetCode global ranking")
    other_platforms: str = Field(default="", description="Details of other coding platforms (CodeForces, HackerRank, etc.)")

    # Achievements & Portfolio
    achievements: str = Field(default="", description="Achievements (hackathons, competitions, awards)")
    certificates: str = Field(default="", description="Certifications the user holds")
    research_papers: str = Field(default="", description="Published research papers if any")
    projects: str = Field(default="", description="Noteworthy projects built")
    open_source_contributions: str = Field(default="", description="Open source contributions if any")

    # Career Target
    target_role: str = Field(..., description="Target job role")
    target_salary: int = Field(..., description="Target annual salary in INR")
    timeframe: str = Field(..., description="Timeframe: 1-2 years, 3-5 years")

    # Additional
    additional_details: str = Field(default="", description="Any additional details the user wants to share")


class CSIBreakdown(BaseModel):
    academic_weight: int = Field(..., ge=0, le=25, description="Academic score out of 25")
    coding_strength: int = Field(..., ge=0, le=25, description="Coding score out of 25")
    internship_weight: int = Field(..., ge=0, le=15, description="Internship/experience score out of 15")
    skill_alignment: int = Field(..., ge=0, le=15, description="Skill alignment score out of 15")
    portfolio_strength: int = Field(..., ge=0, le=20, description="Portfolio (projects, papers, OSS, certs) score out of 20")


class CareerAnalysis(BaseModel):
    csi_score: int = Field(..., ge=0, le=100, description="Career Strength Index out of 100")
    csi_breakdown: CSIBreakdown
    probability_score: int = Field(..., ge=0, le=100, description="Probability of achieving goal in %")
    brutal_summary: str = Field(..., description="Brutally honest AI summary paragraph")
    skill_gap_analysis: List[str] = Field(..., description="List of skill gaps")
    realistic_timeline: str = Field(..., description="Realistic timeline assessment")
    risk_level: str = Field(..., description="Risk level: Low, Medium, High")
    suggested_backup_path: str = Field(..., description="Suggested backup career path")
