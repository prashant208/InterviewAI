from fastapi import APIRouter
from pydantic import BaseModel
from typing import List, Optional
from backend.data.store import questions, skill_gap_attempts
import time
import json
import os
import urllib.request
import urllib.error

router = APIRouter(prefix="/api/skillgap", tags=["skillgap"])

DATA_DIR = os.path.join(os.path.dirname(__file__), "..", "data")
ATTEMPTS_PATH = os.path.abspath(os.path.join(DATA_DIR, "skillgap_attempts.json"))

class AttemptSubmission(BaseModel):
    question_id: int
    outcome: str  # "correct" | "incorrect"
    answer_text: Optional[str] = ""

KEYWORD_CONCEPTS = [
    ("recursion", ["recursion", "recursive", "base case"]),
    ("time-complexity", ["time complexity", "big o", "o(", "complexity"]),
    ("space-complexity", ["space complexity", "memory", "space"]),
    ("dynamic-programming", ["dp", "memo", "tabulation", "memoization"]),
    ("graphs", ["graph", "bfs", "dfs", "topological", "dijkstra"]),
    ("hashing", ["hash", "map", "dictionary"]),
    ("arrays", ["array", "two pointers", "sliding window"]),
    ("sql", ["select", "join", "group by", "window"]),
    ("experimentation", ["ab test", "a/b", "hypothesis", "p-value"]),
    ("modeling", ["model", "regularization", "l1", "l2"]),
]

def detect_concepts_from_text(text: str) -> List[str]:
    if not text:
        return []
    lower = text.lower()
    hits = set()
    for concept, keywords in KEYWORD_CONCEPTS:
        if any(keyword in lower for keyword in keywords):
            hits.add(concept)
    return list(hits)

def detect_misconceptions(text: str, question_concepts: List[str]) -> List[str]:
    if not text:
        return []
    lower = text.lower()
    issues = []
    if "recursion" in question_concepts and "base case" not in lower:
        issues.append("Missing base case in recursion")
    if "time-complexity" in question_concepts and "o(" not in lower and "big o" not in lower:
        issues.append("No time complexity analysis")
    if "dynamic-programming" in question_concepts and "memo" not in lower and "dp" not in lower:
        issues.append("No memoization/tabulation mention")
    return issues

def get_all_questions():
    all_questions = []
    for group in questions.values():
        all_questions.extend(group)
    return all_questions

def load_attempts_from_disk():
    if not os.path.exists(ATTEMPTS_PATH):
        return
    try:
        with open(ATTEMPTS_PATH, "r", encoding="utf-8") as handle:
            data = json.load(handle)
            if isinstance(data, list):
                skill_gap_attempts.clear()
                skill_gap_attempts.extend(data)
    except (OSError, json.JSONDecodeError):
        pass

def save_attempts_to_disk():
    try:
        os.makedirs(os.path.dirname(ATTEMPTS_PATH), exist_ok=True)
        with open(ATTEMPTS_PATH, "w", encoding="utf-8") as handle:
            json.dump(skill_gap_attempts, handle, ensure_ascii=True, indent=2)
    except OSError:
        pass

def get_question_by_id(question_id: int):
    for group in questions.values():
        for item in group:
            if item["id"] == question_id:
                return item
    return None

def get_recency_weight(timestamp: float) -> float:
    age_days = (time.time() - timestamp) / (60 * 60 * 24)
    return 1 / (1 + age_days / 7)

def compute_skill_gap():
    question_map = {q["id"]: q.get("concepts", []) for q in get_all_questions()}
    concept_scores = {}
    misconception_counts = {}

    for attempt in skill_gap_attempts:
        base_concepts = question_map.get(attempt["question_id"], [])
        concepts = list(set(base_concepts + attempt.get("inferred_concepts", []) + attempt.get("llm_concepts", [])))
        weight = get_recency_weight(attempt["timestamp"])
        delta = 1 if attempt["outcome"] == "incorrect" else -0.6

        for concept in concepts:
            if concept not in concept_scores:
                concept_scores[concept] = {"concept": concept, "score": 0, "attempts": 0, "wrong": 0, "right": 0}
            concept_scores[concept]["score"] += delta * weight
            concept_scores[concept]["attempts"] += 1
            if attempt["outcome"] == "incorrect":
                concept_scores[concept]["wrong"] += 1
            else:
                concept_scores[concept]["right"] += 1

        misconceptions = detect_misconceptions(attempt.get("answer_text", ""), base_concepts)
        for item in attempt.get("llm_misconceptions", []):
            misconception_counts[item] = misconception_counts.get(item, 0) + 1
        for item in misconceptions:
            misconception_counts[item] = misconception_counts.get(item, 0) + 1

    weak_concepts = [item for item in concept_scores.values() if item["wrong"] > 0]
    weak_concepts.sort(key=lambda x: (x["wrong"], x["score"]), reverse=True)

    misconceptions = [
        {"label": label, "count": count}
        for label, count in sorted(misconception_counts.items(), key=lambda x: x[1], reverse=True)
    ]

    return {
        "weak_concepts": weak_concepts[:4],
        "misconceptions": misconceptions[:4],
        "attempts_count": len(skill_gap_attempts)
    }

def call_local_llm(answer_text: str, question_text: str, concepts: List[str]) -> dict:
    if not answer_text:
        return {"concepts": [], "misconceptions": []}

    url = os.getenv("LOCAL_LLM_URL", "http://localhost:11434/api/generate")
    model = os.getenv("LOCAL_LLM_MODEL", "llama3.1:8b")

    prompt = (
        "You are a strict JSON generator. Given the question, answer, and known concept tags, "
        "return JSON with two keys: concepts (array of strings) and misconceptions (array of strings). "
        "Only return valid JSON.\n\n"
        f"Question: {question_text}\n"
        f"Known concepts: {concepts}\n"
        f"Answer: {answer_text}\n"
    )

    payload = json.dumps({
        "model": model,
        "prompt": prompt,
        "stream": False,
        "format": "json"
    }).encode("utf-8")

    try:
        req = urllib.request.Request(url, data=payload, headers={"Content-Type": "application/json"})
        with urllib.request.urlopen(req, timeout=2) as response:
            data = json.loads(response.read().decode("utf-8"))
            raw = data.get("response", "{}")
            parsed = json.loads(raw) if isinstance(raw, str) else raw
            return {
                "concepts": parsed.get("concepts", []),
                "misconceptions": parsed.get("misconceptions", [])
            }
    except (urllib.error.URLError, json.JSONDecodeError, ValueError):
        return {"concepts": [], "misconceptions": []}

@router.post("/attempt")
async def record_attempt(submission: AttemptSubmission):
    inferred = detect_concepts_from_text(submission.answer_text or "")
    question = get_question_by_id(submission.question_id)
    question_text = ""
    question_concepts = []
    if question:
        question_text = f"{question.get('title', '')}. {question.get('question', '')}"
        question_concepts = question.get("concepts", [])

    llm_result = call_local_llm(submission.answer_text or "", question_text, question_concepts)
    llm_concepts = llm_result.get("concepts", []) if isinstance(llm_result, dict) else []
    llm_misconceptions = llm_result.get("misconceptions", []) if isinstance(llm_result, dict) else []

    skill_gap_attempts.insert(0, {
        "question_id": submission.question_id,
        "outcome": submission.outcome,
        "answer_text": submission.answer_text or "",
        "inferred_concepts": inferred,
        "llm_concepts": llm_concepts,
        "llm_misconceptions": llm_misconceptions,
        "timestamp": time.time()
    })
    save_attempts_to_disk()
    return {"status": "ok", "attempts_count": len(skill_gap_attempts)}

@router.get("/analysis")
async def get_analysis():
    return compute_skill_gap()

@router.post("/reset")
async def reset_skill_gap():
    skill_gap_attempts.clear()
    save_attempts_to_disk()
    return {"status": "ok", "attempts_count": 0}

load_attempts_from_disk()
