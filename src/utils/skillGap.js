const STORAGE_KEY = 'questionAttempts';

export const loadAttempts = () => {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        return raw ? JSON.parse(raw) : [];
    } catch (err) {
        return [];
    }
};

const KEYWORD_CONCEPTS = [
    { concept: 'recursion', keywords: ['recursion', 'recursive', 'base case'] },
    { concept: 'time-complexity', keywords: ['time complexity', 'big o', 'o(', 'complexity'] },
    { concept: 'space-complexity', keywords: ['space complexity', 'memory', 'space'] },
    { concept: 'dynamic-programming', keywords: ['dp', 'memo', 'tabulation', 'memoization'] },
    { concept: 'graphs', keywords: ['graph', 'bfs', 'dfs', 'topological', 'dijkstra'] },
    { concept: 'hashing', keywords: ['hash', 'map', 'dictionary'] },
    { concept: 'arrays', keywords: ['array', 'two pointers', 'sliding window'] },
    { concept: 'sql', keywords: ['select', 'join', 'group by', 'window'] },
    { concept: 'experimentation', keywords: ['ab test', 'a/b', 'hypothesis', 'p-value'] },
    { concept: 'modeling', keywords: ['model', 'regularization', 'l1', 'l2'] },
];

const detectConceptsFromText = (text) => {
    if (!text) return [];
    const lower = text.toLowerCase();
    const hits = new Set();
    KEYWORD_CONCEPTS.forEach((entry) => {
        if (entry.keywords.some((keyword) => lower.includes(keyword))) {
            hits.add(entry.concept);
        }
    });
    return Array.from(hits);
};

const detectMisconceptions = (text, questionConcepts = []) => {
    if (!text) return [];
    const lower = text.toLowerCase();
    const misconceptions = [];
    if (questionConcepts.includes('recursion') && !lower.includes('base case')) {
        misconceptions.push('Missing base case in recursion');
    }
    if (questionConcepts.includes('time-complexity') && !lower.includes('o(') && !lower.includes('big o')) {
        misconceptions.push('No time complexity analysis');
    }
    if (questionConcepts.includes('dynamic-programming') && !lower.includes('memo') && !lower.includes('dp')) {
        misconceptions.push('No memoization/tabulation mention');
    }
    return misconceptions;
};

// LLM-ready stub: plug an async classifier here later.
export const classifyConceptsLLM = async () => {
    return [];
};

export const recordAttempt = (questionId, outcome, answerText = '') => {
    const attempts = loadAttempts();
    const inferredConcepts = detectConceptsFromText(answerText);
    const next = [
        {
            questionId,
            outcome,
            timestamp: Date.now(),
            answerText,
            inferredConcepts,
            misconceptions: []
        },
        ...attempts
    ];
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch (err) {
        // ignore storage errors
    }
    window.dispatchEvent(new Event('skill-gap-updated'));
    return next;
};

const getRecencyWeight = (timestamp) => {
    const ageMs = Date.now() - timestamp;
    const ageDays = ageMs / (1000 * 60 * 60 * 24);
    return 1 / (1 + ageDays / 7);
};

export const computeConceptScores = (questions, attempts) => {
    const questionMap = new Map();
    questions.forEach((q) => {
        questionMap.set(q.id, q.concepts || []);
    });

    const scores = {};
    attempts.forEach((attempt) => {
        const baseConcepts = questionMap.get(attempt.questionId) || [];
        const concepts = Array.from(new Set([...baseConcepts, ...(attempt.inferredConcepts || [])]));
        const weight = getRecencyWeight(attempt.timestamp);
        const delta = attempt.outcome === 'incorrect' ? 1 : -0.6;
        concepts.forEach((concept) => {
            if (!scores[concept]) {
                scores[concept] = { concept, score: 0, attempts: 0, wrong: 0, right: 0 };
            }
            scores[concept].score += delta * weight;
            scores[concept].attempts += 1;
            if (attempt.outcome === 'incorrect') {
                scores[concept].wrong += 1;
            } else {
                scores[concept].right += 1;
            }
        });
    });

    return Object.values(scores).sort((a, b) => b.score - a.score);
};

export const computeWeakConcepts = (questions, attempts, limit = 3) => {
    const scores = computeConceptScores(questions, attempts)
        .filter((item) => item.score > 0);
    return scores.slice(0, limit);
};

export const computeMisconceptions = (questions, attempts, limit = 3) => {
    const questionMap = new Map();
    questions.forEach((q) => {
        questionMap.set(q.id, q.concepts || []);
    });
    const counts = {};
    attempts.forEach((attempt) => {
        const concepts = questionMap.get(attempt.questionId) || [];
        const rules = detectMisconceptions(attempt.answerText || '', concepts);
        rules.forEach((rule) => {
            counts[rule] = (counts[rule] || 0) + 1;
        });
    });
    return Object.entries(counts)
        .sort((a, b) => b[1] - a[1])
        .slice(0, limit)
        .map(([label, count]) => ({ label, count }));
};
