const API_BASE_URL = '/api';

export const fetchSDEQuestions = async () => {
    const response = await fetch(`${API_BASE_URL}/sde/questions`);
    if (!response.ok) {
        throw new Error('Failed to fetch questions');
    }
    return response.json();
};

export const runCode = async (code, questionId, language = 'python') => {
    const response = await fetch(`${API_BASE_URL}/sde/run`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ code, question_id: questionId, language }),
    });
    if (!response.ok) {
        throw new Error('Failed to execute code');
    }
    return response.json();
};

export const fetchUserDashboard = async () => {
    const response = await fetch(`${API_BASE_URL}/user/dashboard`);
    if (!response.ok) throw new Error('Failed to fetch dashboard stats');
    return response.json();
};

export const fetchUserActivity = async () => {
    const response = await fetch(`${API_BASE_URL}/user/activity`);
    if (!response.ok) throw new Error('Failed to fetch user activity');
    return response.json();
};


export const fetchRoadmap = async (roleId) => {
    const response = await fetch(`${API_BASE_URL}/roadmap/${roleId}`);
    if (!response.ok) throw new Error('Failed to fetch roadmap');
    return response.json();
};

export const fetchQuestionsByCategory = async (categoryId) => {
    const response = await fetch(`${API_BASE_URL}/questions/${categoryId}`);
    if (!response.ok) throw new Error('Failed to fetch questions');
    return response.json();
};

export const recordSkillGapAttempt = async (questionId, outcome, answerText = '') => {
    const response = await fetch(`${API_BASE_URL}/skillgap/attempt`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ question_id: questionId, outcome, answer_text: answerText }),
    });
    if (!response.ok) throw new Error('Failed to record attempt');
    return response.json();
};

export const fetchSkillGapAnalysis = async () => {
    const response = await fetch(`${API_BASE_URL}/skillgap/analysis`);
    if (!response.ok) throw new Error('Failed to fetch skill gap analysis');
    return response.json();
};

export const resetSkillGap = async () => {
    const response = await fetch(`${API_BASE_URL}/skillgap/reset`, {
        method: 'POST',
    });
    if (!response.ok) throw new Error('Failed to reset skill gap');
    return response.json();
};

export const startInterview = async (durationMinutes, behavioralRatio, persona = 'technical') => {
    const response = await fetch(`${API_BASE_URL}/interview/start`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            duration_minutes: durationMinutes,
            behavioral_ratio: behavioralRatio,
            persona: persona
        }),
    });
    if (!response.ok) throw new Error('Failed to start interview');
    return response.json();
};


export const answerInterview = async (sessionId, questionId, answerText) => {
    const response = await fetch(`${API_BASE_URL}/interview/answer`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            session_id: sessionId,
            question_id: questionId,
            answer_text: answerText,
        }),
    });
    if (!response.ok) throw new Error('Failed to submit answer');
    return response.json();
};

export const nextInterview = async (sessionId) => {
    const response = await fetch(`${API_BASE_URL}/interview/next`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ session_id: sessionId }),
    });
    if (!response.ok) throw new Error('Failed to fetch next question');
    return response.json();
};

export const fetchSessionReport = async (sessionId) => {
    const response = await fetch(`${API_BASE_URL}/interview/session/${sessionId}`);
    if (!response.ok) throw new Error('Failed to fetch session report');
    return response.json();
};


export const fetchBookmarks = async () => {
    const response = await fetch(`${API_BASE_URL}/user/bookmarks`);
    if (!response.ok) throw new Error('Failed to fetch bookmarks');
    return response.json();
};

export const toggleBookmark = async (questionId) => {
    const response = await fetch(`${API_BASE_URL}/user/bookmarks/${questionId}`, {
        method: 'POST'
    });
    if (!response.ok) throw new Error('Failed to toggle bookmark');
    return response.json();
};
