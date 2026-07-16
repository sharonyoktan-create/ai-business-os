from fastapi import FastAPI
from pydantic import BaseModel

app = FastAPI(title="AI Business OS API", version="0.1.0")

class Recommendation(BaseModel):
    channel: str
    action: str
    confidence: float
    expected_impact: str

@app.get("/health")
def health() -> dict[str, str]:
    return {"status": "ok"}

@app.get("/recommendations", response_model=list[Recommendation])
def recommendations() -> list[Recommendation]:
    return [
        Recommendation(
            channel="Instagram",
            action="Increase campaign budget by 12%",
            confidence=0.92,
            expected_impact="+18% leads",
        )
    ]
