import React, { useState } from 'react';
import Button from './Button';
import CodeEditor from './CodeEditor';
import { recordSkillGapAttempt } from '../api';

const QuestionViewer = ({ question, onBack, allowedLanguages, onSkillGapUpdated, theme }) => {
    const [showAnswer, setShowAnswer] = useState(false);
    const [lastResult, setLastResult] = useState(null);
    const [latestAnswer, setLatestAnswer] = useState('');

    return (
        <div style={{ maxWidth: '800px', margin: '0 auto', animation: 'fadeIn 0.3s ease' }}>
            <Button
                variant="ghost"
                onClick={onBack}
                className="mb-6"
                style={{ marginBottom: 'var(--spacing-md)', paddingLeft: 0 }}
            >
                ← Back to Questions
            </Button>

            <div style={{
                background: 'var(--color-bg-card)',
                borderRadius: 'var(--radius-lg)',
                padding: 'var(--spacing-lg)',
                border: '1px solid var(--color-border)',
                boxShadow: '0 8px 30px rgba(0,0,0,0.3)'
            }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--spacing-md)' }}>
                    <span style={{
                        fontSize: 'var(--font-size-sm)',
                        color: 'var(--color-accent-secondary)',
                        textTransform: 'uppercase',
                        letterSpacing: '1px',
                        fontWeight: 600
                    }}>
                        {question.topic} • {question.difficulty}
                    </span>
                </div>

                <h2 style={{
                    fontSize: 'var(--font-size-2xl)',
                    marginBottom: 'var(--spacing-lg)',
                    lineHeight: 1.2
                }}>
                    {question.title}
                </h2>

                <div style={{
                    fontSize: 'var(--font-size-lg)',
                    color: 'var(--color-text-secondary)',
                    marginBottom: 'var(--spacing-lg)',
                    lineHeight: 1.6
                }}>
                    {question.question}
                </div>

                {question.code_stub && (
                    <CodeEditor
                        initialCode={question.code_stub}
                        questionId={question.id}
                        allowedLanguages={allowedLanguages}
                        onCodeChange={(value) => setLatestAnswer(value)}
                        theme={theme}
                    />
                )}

                <div style={{ marginTop: 'var(--spacing-lg)', display: 'flex', gap: '0.75rem', alignItems: 'center', flexWrap: 'wrap' }}>
                    <Button
                        variant="secondary"
                        onClick={() => {
                            recordSkillGapAttempt(question.id, 'correct', latestAnswer)
                                .then(() => onSkillGapUpdated?.())
                                .catch(() => {});
                            setLastResult('✅ Marked as correct. Skill insights updated.');
                        }}
                    >
                        Mark Correct
                    </Button>
                    <Button
                        variant="ghost"
                        onClick={() => {
                            recordSkillGapAttempt(question.id, 'incorrect', latestAnswer)
                                .then(() => onSkillGapUpdated?.())
                                .catch(() => {});
                            setLastResult('⚠️ Marked as needs work. Skill insights updated.');
                        }}
                    >
                        Needs Work
                    </Button>
                    {lastResult && (
                        <span style={{ color: 'var(--color-text-secondary)', fontSize: '0.85rem' }}>
                            {lastResult}
                        </span>
                    )}
                </div>

                <div style={{ borderTop: '1px solid var(--color-border)', paddingTop: 'var(--spacing-lg)' }}>
                    {!showAnswer ? (
                        <div style={{ textAlign: 'center', padding: '2rem 0' }}>
                            <Button onClick={() => setShowAnswer(true)}>Show Answer</Button>
                        </div>
                    ) : (
                        <div style={{ animation: 'slideDown 0.3s ease' }}>
                            <h3 style={{ marginBottom: 'var(--spacing-sm)', color: 'var(--color-success)' }}>Answer</h3>
                            <p style={{ lineHeight: 1.6, color: 'var(--color-text-primary)' }}>
                                {question.answer}
                            </p>
                            <div style={{ marginTop: '2rem', textAlign: 'center' }}>
                                <Button variant="secondary" onClick={() => setShowAnswer(false)}>Hide Answer</Button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default QuestionViewer;
