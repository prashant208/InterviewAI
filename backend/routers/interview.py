from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import List, Optional, Dict
from backend.data.store import questions, interview_questions, user_activity
import time
import uuid
import random
import json
import os
import urllib.request
import urllib.error

router = APIRouter(prefix="/api/interview", tags=["interview"])

sessions: Dict[str, dict] = {}

class InterviewStart(BaseModel):
    duration_minutes: int  # 30/45/60
    behavioral_ratio: float = 0.4  # 0.0 - 1.0
    persona: str = "technical" # friendly, technical, tough

class InterviewAnswer(BaseModel):
    session_id: str
    question_id: str
    answer_text: str

class InterviewNext(BaseModel):
    session_id: str

PERSONA_PROMPTS = {
    "friendly": "You are a friendly and encouraging interviewer. Ask a supportive yet curious follow-up question.",
    "technical": "You are a deep-dive technical interviewer. Focus on efficiency, architecture, and low-level details.",
    "tough": "You are a high-pressure, critical interviewer. Challenge the candidate's assumptions and probe for weaknesses."
}

INTERRUPTIONS = {
    "friendly": ["That's interesting, can you tell more?", "How did you feel about that decision?"],
    "technical": ["What's the Big O complexity?", "How does this scale to 1 million users?", "Can you optimize the memory usage?"],
    "tough": ["Are you sure about that?", "That seems inefficient, explain why.", "What if the requirements change entirely?"]
}

def _local_llm(prompt: str) -> str:
    url = os.getenv("LOCAL_LLM_URL", "http://localhost:11434/api/generate")
    model = os.getenv("LOCAL_LLM_MODEL", "llama3.1:8b")
    payload = json.dumps({
        "model": model,
        "prompt": prompt,
        "stream": False
    }).encode("utf-8")
    try:
        req = urllib.request.Request(url, data=payload, headers={"Content-Type": "application/json"})
        with urllib.request.urlopen(req, timeout=3) as response:
            data = json.loads(response.read().decode("utf-8"))
            return data.get("response", "").strip()
    except (urllib.error.URLError, json.JSONDecodeError, ValueError):
        return ""

def _get_technical_pool() -> List[dict]:
    pool = []
    for group in questions.values():
        for q in group:
            pool.append({
                "id": str(q["id"]),
                "title": q["title"],
                "question": q["question"],
                "topic": q.get("topic", "")
            })
    return pool

def _pick_question(session: dict) -> dict:
    behavioral_pool = interview_questions["behavioral"]
    technical_pool = _get_technical_pool()

    use_behavioral = random.random() < session["behavioral_ratio"]
    pool = behavioral_pool if use_behavioral else technical_pool
    random.shuffle(pool)
    for q in pool:
        if q["id"] not in session["asked"]:
            return q
    # fallback: allow repeats if exhausted
    return random.choice(pool)

def _maybe_interrupt(session: dict, question: dict) -> Optional[str]:
    persona = session.get("persona", "technical")
    threshold = 0.5 if persona == "tough" else 0.3 if persona == "technical" else 0.1
    
    if random.random() < threshold:
        return random.choice(INTERRUPTIONS.get(persona, INTERRUPTIONS["technical"]))
    return None

@router.post("/start")
async def start_interview(payload: InterviewStart):
    if payload.duration_minutes not in [30, 45, 60]:
        raise HTTPException(status_code=400, detail="duration_minutes must be 30, 45, or 60")
    if not (0.0 <= payload.behavioral_ratio <= 1.0):
        raise HTTPException(status_code=400, detail="behavioral_ratio must be between 0 and 1")

    session_id = str(uuid.uuid4())
    now = time.time()
    session = {
        "id": session_id,
        "start_time": now,
        "duration_minutes": payload.duration_minutes,
        "behavioral_ratio": payload.behavioral_ratio,
        "persona": payload.persona,
        "asked": [],
        "history": []
    }
    sessions[session_id] = session

    question = _pick_question(session)
    session["asked"].append(question["id"])

    return {
        "session_id": session_id,
        "question": question,
        "remaining_seconds": int(payload.duration_minutes * 60)
    }

@router.post("/answer")
async def answer_question(payload: InterviewAnswer):
    session = sessions.get(payload.session_id)
    if not session:
        raise HTTPException(status_code=404, detail="Session not found")

    persona = session.get("persona", "technical")
    persona_instruction = PERSONA_PROMPTS.get(persona, PERSONA_PROMPTS["technical"])

    prompt = (
        f"{persona_instruction} Based on the question and answer, ask a concise follow-up. "
        "If the answer is strong, probe for depth. If weak, ask for clarification.\n\n"
        f"Question: {payload.question_id}\n"
        f"Answer: {payload.answer_text}\n"
        "Follow-up:"
    )
    follow_up = _local_llm(prompt)
    if not follow_up:
        follow_up = "Can you walk me through your reasoning step by step?"

    feedback_prompt = (
        "You are an expert interview coach. Provide 1-2 sentences of actionable, immediate feedback on the candidate's last answer. "
        "Be encouraging but critical where needed.\n\n"
        f"Question: {payload.question_id}\n"
        f"Answer: {payload.answer_text}\n"
        "Feedback:"
    )
    feedback = _local_llm(feedback_prompt)

    session["history"].append({
        "question_id": payload.question_id,
        "answer": payload.answer_text,
        "follow_up": follow_up,
        "feedback": feedback,
        "timestamp": time.time()
    })


    interruption = _maybe_interrupt(session, {"id": payload.question_id})

    return {
        "follow_up": follow_up,
        "feedback": feedback,
        "interruption": interruption
    }

@router.post("/next")
async def next_question(payload: InterviewNext):
    session = sessions.get(payload.session_id)
    if not session:
        raise HTTPException(status_code=404, detail="Session not found")

    elapsed = time.time() - session["start_time"]
    remaining = max(0, int(session["duration_minutes"] * 60 - elapsed))
    if remaining <= 0:
        return {"done": True, "remaining_seconds": 0}

    question = _pick_question(session)
    session["asked"].append(question["id"])
    interruption = _maybe_interrupt(session, question)

    return {
        "done": False,
        "question": question,
        "interruption": interruption,
        "remaining_seconds": remaining
    }



@router.get("/session/{session_id}")
async def get_session_report(session_id: str):
    session = sessions.get(session_id)
    if not session:
        raise HTTPException(status_code=404, detail="Session not found")

    if not session["history"]:
         return {
            "session_id": session_id,
            "summary": "No questions were answered during this session.",
            "score": 0,
            "history": []
        }

    # Generate a summary using LLM
    history_text = "\n".join([
        f"Q: {h['question_id']}\nA: {h['answer']}" for h in session["history"]
    ])
    
    summary_prompt = (
        "You are a senior hiring manager. Provide a high-level summary of the candidate's performance across these questions. "
        "Highlight 2 strengths and 1 area for improvement. Keep it professional and concise.\n\n"
        f"Interview History:\n{history_text}\n\n"
        "Summary Report:"
    )
    summary = _local_llm(summary_prompt)
    if not summary:
        summary = "The candidate demonstrated solid foundational knowledge across the technical and behavioral domains discussed."

    # Simple mock score calculation
    score = random.randint(65, 95)

    # Save to user activity for streak/progress tracking
    user_activity.append({
        "date": time.strftime("%Y-%m-%d"),
        "type": "interview",
        "score": score,
        "persona": session.get("persona")
    })

    return {
        "session_id": session_id,
        "persona": session.get("persona"),
        "duration_minutes": session.get("duration_minutes"),
        "summary": summary,
        "score": score,
        "history": session["history"]
    }


