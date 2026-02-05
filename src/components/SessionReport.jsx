import React from 'react';
import Button from './Button';
import { ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const SessionReport = ({ report, onFinish }) => {
    if (!report) return null;

    const data = [
        { name: 'Score', value: report.score },
        { name: 'Remaining', value: 100 - report.score },
    ];
    const COLORS = ['var(--color-accent-primary)', 'var(--color-pill-bg)'];

    return (
        <div className="animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto' }}>
            <div className="glass" style={{
                borderRadius: 'var(--radius-lg)',
                padding: '3rem',
                textAlign: 'center',
                marginBottom: '2rem'
            }}>
                <h2 className="text-gradient" style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '1rem' }}>Interview Session Report</h2>
                <p style={{ color: 'var(--color-text-secondary)', marginBottom: '3rem' }}>
                    Great job! You've completed a {report.duration_minutes} minute session with the <strong style={{ color: 'var(--color-text-primary)' }}>{report.persona}</strong> persona.
                </p>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem', alignItems: 'center' }}>
                    <div style={{ height: '200px', position: 'relative' }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={data}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={80}
                                    paddingAngle={5}
                                    dataKey="value"
                                    startAngle={90}
                                    endAngle={-270}
                                >
                                    {data.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} stroke="none" />
                                    ))}
                                </Pie>
                            </PieChart>
                        </ResponsiveContainer>
                        <div style={{
                            position: 'absolute',
                            top: '50%',
                            left: '50%',
                            transform: 'translate(-50%, -50%)',
                            textAlign: 'center'
                        }}>
                            <div style={{ fontSize: '2.5rem', fontWeight: 800 }}>{report.score}</div>
                            <div style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)', textTransform: 'uppercase' }}>Overall Score</div>
                        </div>
                    </div>

                    <div style={{ textAlign: 'left' }}>
                        <h4 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1rem' }}>AI Summary Performance</h4>
                        <p style={{ color: 'var(--color-text-secondary)', lineHeight: 1.6, fontSize: '0.95rem' }}>
                            {report.summary}
                        </p>
                    </div>
                </div>
            </div>

            <div style={{ display: 'grid', gap: '1.5rem', marginBottom: '3rem' }}>
                <h3 style={{ fontSize: '1.5rem', fontWeight: 700 }}>Question Breakdown</h3>
                {report.history.map((h, i) => (
                    <div key={i} className="glass" style={{ padding: '2rem', borderRadius: 'var(--radius-lg)' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                            <span style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--color-accent-primary)', textTransform: 'uppercase' }}>Question {i + 1}</span>
                            <span style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)' }}>{new Date(h.timestamp * 1000).toLocaleTimeString()}</span>
                        </div>
                        <h4 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1rem' }}>{h.question_id}</h4>
                        <div style={{ marginBottom: '1.5rem' }}>
                            <div style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--color-text-secondary)', marginBottom: '0.5rem', textTransform: 'uppercase' }}>Your Answer</div>
                            <p style={{ color: 'var(--color-text-primary)', fontSize: '0.95rem', lineHeight: 1.6, background: 'var(--color-input-bg)', padding: '1rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)' }}>
                                {h.answer}
                            </p>
                        </div>
                        {h.feedback && (
                            <div style={{
                                padding: '1.25rem',
                                borderLeft: '4px solid var(--color-success)',
                                background: 'var(--color-success-soft)',
                                color: 'var(--color-success)',
                                borderRadius: 'var(--radius-md)'
                            }}>
                                <div style={{ fontSize: '0.75rem', fontWeight: 800, marginBottom: '0.5rem', textTransform: 'uppercase' }}>AI Expert Feedback</div>
                                <p style={{ fontSize: '0.95rem', lineHeight: 1.5 }}>{h.feedback}</p>
                            </div>
                        )}
                        {h.follow_up && (
                            <div style={{
                                marginTop: '1rem',
                                padding: '1.25rem',
                                borderLeft: '4px solid var(--color-accent-secondary)',
                                background: 'var(--color-accent-secondary-soft)',
                                color: 'var(--color-accent-secondary)',
                                borderRadius: 'var(--radius-md)'
                            }}>
                                <div style={{ fontSize: '0.75rem', fontWeight: 800, marginBottom: '0.5rem', textTransform: 'uppercase' }}>Follow-up Asked</div>
                                <p style={{ fontSize: '0.95rem', lineHeight: 1.5 }}>{h.follow_up}</p>
                            </div>
                        )}
                    </div>
                ))}
            </div>

            <div style={{ textAlign: 'center', paddingBottom: '4rem' }}>
                <Button onClick={onFinish} style={{ minWidth: '200px', padding: '1rem' }}>Back to Dashboard</Button>
            </div>
        </div>
    );
};

export default SessionReport;
