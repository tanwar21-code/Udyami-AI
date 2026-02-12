import json
import re


def extract_json_from_response(text: str) -> dict:
    """
    Extract JSON from LLM response that may contain markdown code fences
    or extra text around the JSON object.
    """
    # Try to find JSON in markdown code fences first
    fence_pattern = r"```(?:json)?\s*\n?(.*?)\n?\s*```"
    match = re.search(fence_pattern, text, re.DOTALL)
    if match:
        text = match.group(1).strip()

    # Try direct JSON parse
    try:
        return json.loads(text)
    except json.JSONDecodeError:
        pass

    # Try to find a JSON object in the text
    brace_start = text.find("{")
    brace_end = text.rfind("}")
    if brace_start != -1 and brace_end != -1:
        try:
            return json.loads(text[brace_start : brace_end + 1])
        except json.JSONDecodeError:
            pass

    raise ValueError("Could not extract valid JSON from LLM response")


def clamp(value: int, min_val: int, max_val: int) -> int:
    """Clamp a value between min and max."""
    return max(min_val, min(max_val, value))


def sanitize_analysis(data: dict) -> dict:
    """Sanitize and clamp scores in the analysis response."""
    data["csi_score"] = clamp(data.get("csi_score", 0), 0, 100)
    data["probability_score"] = clamp(data.get("probability_score", 0), 0, 100)

    breakdown = data.get("csi_breakdown", {})
    breakdown["academic_weight"] = clamp(breakdown.get("academic_weight", 0), 0, 25)
    breakdown["coding_strength"] = clamp(breakdown.get("coding_strength", 0), 0, 25)
    breakdown["internship_weight"] = clamp(breakdown.get("internship_weight", 0), 0, 15)
    breakdown["skill_alignment"] = clamp(breakdown.get("skill_alignment", 0), 0, 15)
    breakdown["portfolio_strength"] = clamp(breakdown.get("portfolio_strength", 0), 0, 20)
    data["csi_breakdown"] = breakdown

    valid_risks = ["Low", "Medium", "High"]
    if data.get("risk_level") not in valid_risks:
        data["risk_level"] = "High"

    if not isinstance(data.get("skill_gap_analysis"), list):
        data["skill_gap_analysis"] = [str(data.get("skill_gap_analysis", "No data"))]

    return data
