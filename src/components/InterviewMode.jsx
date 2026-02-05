import React, { useEffect, useRef, useState } from 'react';
import Button from './Button';
import { startInterview, answerInterview, nextInterview, fetchSessionReport } from '../api';
import SessionReport from './SessionReport';


const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
};

const InterviewMode = () => {
    const [duration, setDuration] = useState(45);
    const [behavioralRatio, setBehavioralRatio] = useState(0.4);
    const [persona, setPersona] = useState('technical');
    const [sessionId, setSessionId] = useState(null);
    const [question, setQuestion] = useState(null);
    const [answer, setAnswer] = useState('');
    const [followUp, setFollowUp] = useState(null);
    const [feedback, setFeedback] = useState(null);
    const [interruption, setInterruption] = useState(null);
    const [remainingSeconds, setRemainingSeconds] = useState(0);

    const [isRunning, setIsRunning] = useState(false);
    const [isListening, setIsListening] = useState(false);
    const [report, setReport] = useState(null);
    const [stream, setStream] = useState(null);
    const videoRef = useRef(null);
    const recognitionRef = useRef(null);
    const timerRef = useRef(null);

    const personas = [
        { id: 'friendly', name: 'Friendly', icon: '😊', description: 'Encouraging and supportive' },
        { id: 'technical', name: 'Technical', icon: '💻', description: 'Deep technical focus' },
        { id: 'tough', name: 'Tough', icon: '😤', description: 'Critical and high-pressure' }
    ];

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

    useEffect(() => {
        if (sessionId && !stream) {
            navigator.mediaDevices.getUserMedia({ video: true, audio: false })
                .then(s => {
                    setStream(s);
                    if (videoRef.current) videoRef.current.srcObject = s;
                })
                .catch(err => console.error("Webcam error:", err));
        }
        return () => {
            if (stream) {
                stream.getTracks().forEach(track => track.stop());
            }
        };
    }, [sessionId]);

    useEffect(() => {
        if (videoRef.current && stream) {
            videoRef.current.srcObject = stream;
        }
    }, [stream, sessionId]);

    // Speech Recognition Setup
    useEffect(() => {
        if (typeof window !== 'undefined' && (window.SpeechRecognition || window.webkitSpeechRecognition)) {
            const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
            recognitionRef.current = new SpeechRecognition();
            recognitionRef.current.continuous = true;
            recognitionRef.current.interimResults = true;

            recognitionRef.current.onresult = (event) => {
                let currentTranscript = '';
                for (let i = event.resultIndex; i < event.results.length; i++) {
                    currentTranscript += event.results[i][0].transcript;
                }
                setAnswer(currentTranscript);
            };

            recognitionRef.current.onerror = (event) => {
                console.error("Speech recognition error:", event.error);
                setIsListening(false);
            };

            recognitionRef.current.onend = () => {
                setIsListening(false);
            };
        }
    }, []);

    const toggleListening = () => {
        if (!recognitionRef.current) {
            alert("Speech recognition is not supported in this browser.");
            return;
        }

        if (isListening) {
            recognitionRef.current.stop();
            setIsListening(false);
        } else {
            recognitionRef.current.start();
            setIsListening(true);
        }
    };

    const handleStart = async () => {
        const data = await startInterview(duration, behavioralRatio, persona);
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
        setFeedback(data.feedback || null);
        setInterruption(data.interruption || null);
        if (isListening) {
            recognitionRef.current.stop();
        }
    };



    const handleNext = async () => {
        if (!sessionId) return;
        const data = await nextInterview(sessionId);
        if (data.done) {
            const reportData = await fetchSessionReport(sessionId);
            setReport(reportData);
            setSessionId(null);
            setIsRunning(false);
            setQuestion(null);
        } else {
            setQuestion(data.question);
            setRemainingSeconds(data.remaining_seconds);
            setAnswer('');
            setFollowUp(null);
            setFeedback(null);
            setInterruption(data.interruption || null);
        }
    };


    if (report) {
        return <SessionReport report={report} onFinish={() => setReport(null)} />;
    }

    return (
        <div className="animate-fade-in">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2.5rem' }}>
                <div>
                    <h2 className="text-gradient" style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '0.5rem', letterSpacing: '-0.02em' }}>
                        Interview Simulation 🎙️
                    </h2>
                    <p style={{ color: 'var(--color-text-secondary)', fontSize: '1.1rem' }}>
                        Timed simulation with AI-driven behavioral and technical challenges.
                    </p>
                </div>
                <div className="glass" style={{
                    padding: '0.75rem 1.25rem',
                    borderRadius: 'var(--radius-md)',
                    minWidth: '140px',
                    textAlign: 'center'
                }}>
                    <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-secondary)', textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 600, marginBottom: '0.25rem' }}>
                        Time Remaining
                    </div>
                    <div style={{ fontSize: '1.5rem', fontWeight: 700, color: remainingSeconds < 300 ? 'var(--color-error)' : 'var(--color-text-primary)' }}>
                        {formatTime(remainingSeconds)}
                    </div>
                </div>
            </div>

            {!sessionId && (
                <div className="glass" style={{
                    borderRadius: 'var(--radius-lg)',
                    padding: '2.5rem',
                    display: 'grid',
                    gap: '2.5rem',
                    maxWidth: '900px',
                    margin: '0 auto'
                }}>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem' }}>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                            <label style={{ fontSize: 'var(--font-size-sm)', fontWeight: 600, color: 'var(--color-text-secondary)' }}>Session Duration</label>
                            <select
                                value={duration}
                                onChange={(e) => setDuration(parseInt(e.target.value, 10))}
                                style={{
                                    background: 'var(--color-input-bg)',
                                    border: '1px solid var(--color-border)',
                                    color: 'var(--color-text-primary)',
                                    padding: '0.75rem',
                                    borderRadius: 'var(--radius-md)',
                                    fontSize: 'var(--font-size-base)'
                                }}
                            >
                                <option value={30}>30 minutes</option>
                                <option value={45}>45 minutes</option>
                                <option value={60}>60 minutes</option>
                            </select>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                            <label style={{ fontSize: 'var(--font-size-sm)', fontWeight: 600, color: 'var(--color-text-secondary)' }}>
                                Behavioral Mix: {Math.round(behavioralRatio * 100)}%
                            </label>
                            <input
                                type="range"
                                min="0"
                                max="1"
                                step="0.1"
                                value={behavioralRatio}
                                onChange={(e) => setBehavioralRatio(parseFloat(e.target.value))}
                                style={{ width: '100%', accentColor: 'var(--color-accent-primary)' }}
                            />
                        </div>
                    </div>

                    <div>
                        <label style={{ fontSize: 'var(--font-size-sm)', fontWeight: 600, color: 'var(--color-text-secondary)', display: 'block', marginBottom: '1rem' }}>
                            Select AI Persona
                        </label>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
                            {personas.map((p) => (
                                <div
                                    key={p.id}
                                    onClick={() => setPersona(p.id)}
                                    style={{
                                        padding: '1.25rem',
                                        borderRadius: 'var(--radius-md)',
                                        background: persona === p.id ? 'var(--color-accent-soft)' : 'var(--color-input-bg)',
                                        border: '1px solid',
                                        borderColor: persona === p.id ? 'var(--color-accent-primary)' : 'var(--color-border)',
                                        cursor: 'pointer',
                                        transition: 'var(--transition-base)',
                                        textAlign: 'center'
                                    }}
                                >
                                    <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>{p.icon}</div>
                                    <div style={{ fontWeight: 700, marginBottom: '0.25rem' }}>{p.name}</div>
                                    <div style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)' }}>{p.description}</div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <Button onClick={handleStart} style={{ padding: '1rem', width: '100%', fontSize: 'var(--font-size-lg)' }}>Launch Practice Session</Button>
                </div>
            )}

            {sessionId && question && (
                <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) 320px', gap: '2rem', alignItems: 'start' }}>
                    <div style={{ display: 'grid', gap: '2rem' }}>
                        <div className="glass" style={{ borderRadius: 'var(--radius-lg)', padding: '2rem' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                                <span style={{
                                    padding: '0.4rem 0.8rem',
                                    background: 'var(--color-accent-soft)',
                                    border: '1px solid var(--color-accent-soft-border)',
                                    borderRadius: 'var(--radius-full)',
                                    color: 'var(--color-accent-primary)',
                                    fontSize: 'var(--font-size-xs)',
                                    fontWeight: 600
                                }}>
                                    {question.topic || 'General'}
                                </span>
                            </div>
                            <h3 style={{ fontSize: '1.75rem', fontWeight: 700, marginBottom: '1rem', lineHeight: 1.3 }}>{question.title}</h3>
                            <p style={{ color: 'var(--color-text-secondary)', fontSize: '1.1rem', lineHeight: 1.6, marginBottom: '2rem' }}>{question.question}</p>

                            {interruption && (
                                <div className="animate-fade-in" style={{
                                    padding: '1.25rem',
                                    borderLeft: '4px solid var(--color-warning)',
                                    borderRadius: 'var(--radius-md)',
                                    background: 'var(--color-warning-soft)',
                                    color: 'var(--color-warning)',
                                    marginBottom: '1.5rem',
                                    fontWeight: 500
                                }}>
                                    <span style={{ textTransform: 'uppercase', fontSize: '0.7rem', fontWeight: 800, display: 'block', marginBottom: '0.5rem' }}>Interruption from AI</span>
                                    {interruption}
                                </div>
                            )}

                            <div style={{ position: 'relative', marginBottom: '1.5rem' }}>
                                <textarea
                                    value={answer}
                                    onChange={(e) => setAnswer(e.target.value)}
                                    placeholder="State your answer clearly or use the microphone..."
                                    rows={8}
                                    style={{
                                        width: '100%',
                                        background: 'var(--color-input-bg)',
                                        border: '1px solid var(--color-border)',
                                        color: 'var(--color-text-primary)',
                                        padding: '1.25rem',
                                        borderRadius: 'var(--radius-lg)',
                                        fontSize: '1.1rem',
                                        lineHeight: 1.6,
                                        resize: 'none',
                                        transition: 'var(--transition-base)'
                                    }}
                                />
                                <button
                                    onClick={toggleListening}
                                    style={{
                                        position: 'absolute',
                                        bottom: '1.25rem',
                                        right: '1.25rem',
                                        width: '48px',
                                        height: '48px',
                                        borderRadius: 'var(--radius-full)',
                                        background: isListening ? 'var(--color-error)' : 'var(--color-accent-primary)',
                                        color: 'white',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        fontSize: '1.25rem',
                                        boxShadow: 'var(--shadow-md)',
                                        cursor: 'pointer',
                                        border: 'none',
                                        animation: isListening ? 'pulse 1.5s infinite' : 'none'
                                    }}
                                    title={isListening ? "Stop Listening" : "Start Voice Input"}
                                >
                                    {isListening ? '⏹️' : '🎙️'}
                                </button>
                            </div>

                            <div style={{ display: 'flex', gap: '1rem' }}>
                                <Button variant="primary" onClick={handleAnswer} style={{ minWidth: '160px' }}>Submit Answer</Button>
                                <Button variant="secondary" onClick={handleNext} style={{ minWidth: '160px' }}>Skip Question</Button>
                            </div>

                            {followUp && (
                                <div className="animate-fade-in" style={{
                                    marginTop: '2rem',
                                    padding: '1.25rem',
                                    borderLeft: '4px solid var(--color-accent-secondary)',
                                    borderRadius: 'var(--radius-md)',
                                    background: 'var(--color-accent-secondary-soft)',
                                    color: 'var(--color-accent-secondary)',
                                    fontWeight: 500
                                }}>
                                    <span style={{ textTransform: 'uppercase', fontSize: '0.7rem', fontWeight: 800, display: 'block', marginBottom: '0.5rem' }}>Follow‑up Question</span>
                                    {followUp}
                                </div>
                            )}

                            {feedback && (
                                <div className="animate-fade-in" style={{
                                    marginTop: '1.5rem',
                                    padding: '1.25rem',
                                    borderLeft: '4px solid var(--color-success)',
                                    borderRadius: 'var(--radius-md)',
                                    background: 'var(--color-success-soft)',
                                    color: 'var(--color-success)',
                                    fontWeight: 500
                                }}>
                                    <span style={{ textTransform: 'uppercase', fontSize: '0.7rem', fontWeight: 800, display: 'block', marginBottom: '0.5rem' }}>AI Feedback</span>
                                    {feedback}
                                </div>
                            )}
                        </div>
                    </div>


                    <div style={{ position: 'sticky', top: '100px' }}>
                        <div className="glass" style={{ borderRadius: 'var(--radius-lg)', overflow: 'hidden', height: '240px', position: 'relative' }}>
                            <video
                                ref={videoRef}
                                autoPlay
                                playsInline
                                muted
                                style={{ width: '100%', height: '100%', objectFit: 'cover', transform: 'scaleX(-1)' }}
                            />
                            <div style={{
                                position: 'absolute',
                                bottom: '1rem',
                                left: '1rem',
                                padding: '0.25rem 0.5rem',
                                background: 'rgba(0,0,0,0.5)',
                                color: 'white',
                                fontSize: '0.75rem',
                                borderRadius: '4px',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.5rem'
                            }}>
                                <div style={{ width: '8px', height: '8px', background: 'var(--color-error)', borderRadius: '50%' }} />
                                REC LIVE
                            </div>
                        </div>

                        <div className="glass" style={{ marginTop: '1.5rem', padding: '1.5rem', borderRadius: 'var(--radius-lg)' }}>
                            <h4 style={{ fontSize: 'var(--font-size-sm)', fontWeight: 700, marginBottom: '1rem', color: 'var(--color-text-secondary)', textTransform: 'uppercase' }}>Session Stats</h4>
                            <div style={{ display: 'grid', gap: '1rem' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                    <span style={{ color: 'var(--color-text-secondary)', fontSize: 'var(--font-size-xs)' }}>Difficulty</span>
                                    <span style={{ fontWeight: 600, fontSize: 'var(--font-size-xs)' }}>Medium</span>
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                    <span style={{ color: 'var(--color-text-secondary)', fontSize: 'var(--font-size-xs)' }}>Persona</span>
                                    <span style={{ fontWeight: 600, fontSize: 'var(--font-size-xs)', textTransform: 'capitalize' }}>{persona}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
            <style>{`
                @keyframes pulse {
                    0% { transform: scale(1); box-shadow: 0 0 0 0 rgba(239, 68, 68, 0.4); }
                    70% { transform: scale(1.1); box-shadow: 0 0 0 10px rgba(239, 68, 68, 0); }
                    100% { transform: scale(1); box-shadow: 0 0 0 0 rgba(239, 68, 68, 0); }
                }
            `}</style>
        </div>
    );
};


export default InterviewMode;
