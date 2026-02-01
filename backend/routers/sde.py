from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import Optional
from backend.data.store import questions
import sys
import io

router = APIRouter(prefix="/api/sde", tags=["sde"])

class CodeSubmission(BaseModel):
    code: str
    question_id: int
    language: Optional[str] = "python"

@router.get("/questions")
async def get_questions():
    """Get all SDE questions."""
    return questions["sde"]

@router.post("/run")
async def run_code(submission: CodeSubmission):
    """
    Mock code execution. 
    WARNING: Executing arbitrary code is dangerous. 
    This is a simplified mock for basic demonstration purposes using exec().
    In a real production environment, use a sandboxed environment (e.g., Docker, isolate).
    """
    language = (submission.language or "python").lower()
    if language != "python":
        return {"output": "Execution is currently supported for Python only.", "status": "error"}

    code = submission.code
    
    # Capture stdout
    old_stdout = sys.stdout
    redirected_output = sys.stdout = io.StringIO()
    
    try:
        # Create a local scope to avoid polluting global scope
        local_scope = {}
        exec(code, {}, local_scope)
        
        # If the user defines a function, we might want to test it?
        # For this MVP, we just run the code and capture print() output.
        
        output = redirected_output.getvalue()
        return {"output": output if output else "Code executed successfully (no output).", "status": "success"}
    except Exception as e:
        return {"output": str(e), "status": "error"}
    finally:
        sys.stdout = old_stdout
