from fastapi import APIRouter
from backend.data.store import roadmap

router = APIRouter(prefix="/api/roadmap", tags=["roadmap"])

@router.get("/{role_id}")
async def get_roadmap(role_id: str):
    """Get the roadmap structure for a specific role."""
    if role_id in roadmap:
        return roadmap[role_id]
    return {"error": "Roadmap not found", "available_roles": list(roadmap.keys())}
