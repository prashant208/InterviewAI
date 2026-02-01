from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import List, Optional, Dict
from backend.data.store import questions, interview_questions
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

class InterviewAnswer(BaseModel):
    session_id: str
    question_id: str
    answer_text: str

class InterviewNext(BaseModel):
    session_id: str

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

def _maybe_interrupt(question: dict) -> Optional[str]:
    if question.get("topic") and random.random() < 0.45:
        return random.choice([
            "Can you optimize that?",
            "What’s the time and space complexity?",
            "How would you handle edge cases?",
            "Can you explain your approach at a high level?"
        ])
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

    prompt = (
        "You are an interviewer. Based on the question and answer, ask a concise follow-up. "
        "If the answer is strong, probe for depth. If weak, ask for clarification.\n\n"
        f"Question: {payload.question_id}\n"
        f"Answer: {payload.answer_text}\n"
        "Follow-up:"
    )
    follow_up = _local_llm(prompt)
    if not follow_up:
        follow_up = "Can you walk me through your reasoning step by step?"

    session["history"].append({
        "question_id": payload.question_id,
        "answer": payload.answer_text,
        "follow_up": follow_up,
        "timestamp": time.time()
    })

    interruption = None
    # Try to infer technical vs behavioral by id prefix
    if not payload.question_id.startswith("bhv_"):
        interruption = random.choice([
            "Can you optimize that?",
            "What’s the time and space complexity?"
        ]) if random.random() < 0.5 else None

    return {
        "follow_up": follow_up,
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
    interruption = _maybe_interrupt(question)

    return {
        "done": False,
        "question": question,
        "interruption": interruption,
        "remaining_seconds": remaining
    }
