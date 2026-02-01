import React, { useEffect, useRef, useState } from 'react';
import Button from './Button';
import { startInterview, answerInterview, nextInterview } from '../api';

const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
};

const InterviewMode = () => {
    const [duration, setDuration] = useState(45);
    const [behavioralRatio, setBehavioralRatio] = useState(0.4);
    const [sessionId, setSessionId] = useState(null);
    const [question, setQuestion] = useState(null);
    const [answer, setAnswer] = useState('');
    const [followUp, setFollowUp] = useState(null);
    const [interruption, setInterruption] = useState(null);
    const [remainingSeconds, setRemainingSeconds] = useState(0);
    const [isRunning, setIsRunning] = useState(false);
    const timerRef = useRef(null);

    useEffect(() => {
        if (!isRunning || remainingSeconds <= 0) {
            if (timerRef.current) {
                clearInterval(timerRef.current);
                timerRef.current = null;
            }
            return;
        }
        if (!timerRef.current) {
            timerRef.current = setInterval(() => {
                setRemainingSeconds((prev) => Math.max(0, prev - 1));
            }, 1000);
        }
        return () => {
            if (timerRef.current) {
                clearInterval(timerRef.current);
                timerRef.current = null;
            }
        };
    }, [isRunning, remainingSeconds]);

    const handleStart = async () => {
        const data = await startInterview(duration, behavioralRatio);
        setSessionId(data.session_id);
        setQuestion(data.question);
        setRemainingSeconds(data.remaining_seconds || duration * 60);
        setIsRunning(true);
        setAnswer('');
        setFollowUp(null);
        setInterruption(null);
    };

    const handleAnswer = async () => {
        if (!sessionId || !question) return;
        const data = await answerInterview(sessionId, question.id, answer);
        setFollowUp(data.follow_up || null);
        setInterruption(data.interruption || null);
    };

    const handleNext = async () => {
        if (!sessionId) return;
        const data = await nextInterview(sessionId);
        if (data.done) {
            setIsRunning(false);
            setQuestion(null);
            setFollowUp(null);
            setInterruption(null);
            setRemainingSeconds(0);
            return;
        }
        setQuestion(data.question);
        setInterruption(data.interruption || null);
        setFollowUp(null);
        setAnswer('');
        setRemainingSeconds(data.remaining_seconds ?? remainingSeconds);
    };

    return (
        <div style={{ animation: 'fadeIn 0.4s ease' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <div>
                    <h2 style={{ fontSize: '2rem', marginBottom: '0.4rem' }}>Interview Simulation 🎙️</h2>
                    <p style={{ color: 'var(--color-text-secondary)' }}>
                        Timed, mixed behavioral + technical, with follow-ups and interruptions.
                    </p>
                </div>
                <div style={{
                    padding: '0.6rem 1rem',
                    borderRadius: '10px',
                    border: '1px solid var(--color-border)',
                    background: 'rgba(255,255,255,0.04)',
                    minWidth: '120px',
                    textAlign: 'center'
                }}>
                    <div style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)' }}>Time Left</div>
                    <div style={{ fontSize: '1.3rem', fontWeight: 600 }}>
                        {formatTime(remainingSeconds)}
                    </div>
                </div>
            </div>

            {!sessionId && (
                <div style={{
                    background: 'var(--color-bg-card)',
                    border: '1px solid var(--color-border)',
                    borderRadius: '12px',
                    padding: '1.5rem',
                    display: 'grid',
                    gap: '1rem',
                    maxWidth: '720px'
                }}>
                    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                        <label style={{ color: 'var(--color-text-secondary)' }}>Duration</label>
                        <select
                            value={duration}
                            onChange={(e) => setDuration(parseInt(e.target.value, 10))}
                            style={{
                                background: 'rgba(255,255,255,0.05)',
                                border: '1px solid var(--color-border)',
                                color: 'var(--color-text-primary)',
                                padding: '0.35rem 0.6rem',
                                borderRadius: '8px'
                            }}
                        >
                            <option value={30}>30 minutes</option>
                            <option value={45}>45 minutes</option>
                            <option value={60}>60 minutes</option>
                        </select>
                    </div>
                    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                        <label style={{ color: 'var(--color-text-secondary)' }}>Behavioral Mix</label>
                        <input
                            type="range"
                            min="0"
                            max="1"
                            step="0.1"
                            value={behavioralRatio}
                            onChange={(e) => setBehavioralRatio(parseFloat(e.target.value))}
                        />
                        <span style={{ color: 'var(--color-text-secondary)' }}>{Math.round(behavioralRatio * 100)}%</span>
                    </div>
                    <Button onClick={handleStart}>Start Interview</Button>
                </div>
            )}

            {sessionId && question && (
                <div style={{
                    background: 'var(--color-bg-card)',
                    border: '1px solid var(--color-border)',
                    borderRadius: '12px',
                    padding: '1.5rem',
                    display: 'grid',
                    gap: '1rem'
                }}>
                    <div style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)' }}>
                        {question.topic ? `${question.topic} • ` : ''}{question.id}
                    </div>
                    <h3 style={{ marginBottom: 0 }}>{question.title}</h3>
                    <p style={{ color: 'var(--color-text-secondary)' }}>{question.question}</p>

                    {interruption && (
                        <div style={{
                            padding: '0.75rem',
                            border: '1px solid rgba(245, 158, 11, 0.6)',
                            borderRadius: '10px',
                            background: 'rgba(245, 158, 11, 0.08)',
                            color: '#F59E0B'
                        }}>
                            Interruption: {interruption}
                        </div>
                    )}

                    <textarea
                        value={answer}
                        onChange={(e) => setAnswer(e.target.value)}
                        placeholder="Type your response..."
                        rows={6}
                        style={{
                            background: 'rgba(255,255,255,0.05)',
                            border: '1px solid var(--color-border)',
                            color: 'var(--color-text-primary)',
                            padding: '0.75rem',
                            borderRadius: '10px',
                            resize: 'vertical'
                        }}
                    />

                    <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                        <Button variant="secondary" onClick={handleAnswer}>Submit Answer</Button>
                        <Button variant="ghost" onClick={handleNext}>Next Question</Button>
                    </div>

                    {followUp && (
                        <div style={{
                            padding: '0.75rem',
                            border: '1px solid rgba(59, 130, 246, 0.6)',
                            borderRadius: '10px',
                            background: 'rgba(59, 130, 246, 0.08)',
                            color: '#60A5FA'
                        }}>
                            Follow‑up: {followUp}
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default InterviewMode;
