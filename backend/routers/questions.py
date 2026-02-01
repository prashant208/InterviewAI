from fastapi import APIRouter
from backend.data.store import questions

router = APIRouter(prefix="/api/questions", tags=["questions"])

@router.get("/{category_id}")
async def get_questions(category_id: str):
    """Get questions for a specific category."""
    if category_id in questions:
        return questions[category_id]
    return {"error": "Questions not found", "available_categories": list(questions.keys())}
