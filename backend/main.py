from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from models import CareerInput, CareerAnalysis
from ai_engine import analyze_career

app = FastAPI(
    title="Udyami-AI",
    description="Brutally honest AI career analysis engine",
    version="1.0.0",
)

# CORS — allow frontend dev server
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
async def root():
    return {"status": "operational", "service": "Udyami-AI Career Analysis Engine"}


@app.post("/analyze", response_model=CareerAnalysis)
async def analyze(data: CareerInput):
    """
    Analyze a candidate's career profile and return a brutally honest assessment.
    """
    try:
        result = await analyze_career(data)
        return CareerAnalysis(**result)
    except ValueError as e:
        raise HTTPException(status_code=500, detail=str(e))
    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Analysis failed: {str(e)}",
        )
