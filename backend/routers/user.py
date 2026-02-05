from fastapi import APIRouter
import random
from typing import List, Dict

router = APIRouter(prefix="/api/user", tags=["user"])

@router.get("/bookmarks")
async def get_bookmarks():
    """Get list of bookmarked question IDs."""
    from backend.data.store import bookmarks
    return list(bookmarks)

@router.post("/bookmarks/{question_id}")
async def toggle_bookmark(question_id: int):
    """Toggle bookmark status for a question."""
    from backend.data.store import bookmarks
    if question_id in bookmarks:
        bookmarks.remove(question_id)
        return {"status": "removed", "bookmarked": False}
    else:
        bookmarks.add(question_id)
        return {"status": "added", "bookmarked": True}

# Mock Data Generator to simulate dynamic stats
@router.get("/dashboard")
async def get_dashboard_stats():
    """
    Get mock user analytics dashboard data.
    In a real app, this would query the database.
    """
    return {
        "overview": {
            "total_solved": 42,
            "total_questions": 150,
            "current_streak": 7,
            "longest_streak": 14,
            "global_rank": 1205
        },
        "skills": [
            {"name": "Algorithms", "score": 75, "color": "#8b5cf6"},
            {"name": "System Design", "score": 40, "color": "#06b6d4"},
            {"name": "Machine Learning", "score": 60, "color": "#10b981"},
            {"name": "Data Structures", "score": 85, "color": "#f59e0b"}
        ],
        "recent_activity": [
            {"date": "2024-03-10", "count": 3},
            {"date": "2024-03-11", "count": 5},
            {"date": "2024-03-12", "count": 2},
            {"date": "2024-03-13", "count": 0},
            {"date": "2024-03-14", "count": 4},
            {"date": "2024-03-15", "count": 6},
            {"date": "2024-03-16", "count": 3}, # Today
        ]
    }

@router.get("/activity")
async def get_user_activity():
    """Get history of interview scores and practice activity."""
    from backend.data.store import user_activity
    return user_activity
