import React, { useEffect, useState } from 'react';
import StatsCard from './StatsCard';
import Card from './Card';
import { fetchUserDashboard, fetchBookmarks, fetchSDEQuestions } from '../api';

const Dashboard = ({ weakConcepts = [], misconceptions = [], onResetSkillGap }) => {
    const [stats, setStats] = useState(null);
    const [bookmarks, setBookmarks] = useState([]);
    const [questions, setQuestions] = useState([]); // Needed to show details for bookmarks
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadDashboardData = async () => {
            setLoading(true);
            try {
                const [dashboardData, bookmarkIds, sdeData] = await Promise.all([
                    fetchUserDashboard(),
                    fetchBookmarks(),
                    fetchSDEQuestions()
                ]);
                setStats(dashboardData);
                setBookmarks(bookmarkIds);
                setQuestions(sdeData);
            } catch (err) {
                console.error("Failed to load dashboard data", err);
            } finally {
                setLoading(false);
            }
        };
        loadDashboardData();
    }, []);

    if (loading) return <div style={{ padding: '2rem', textAlign: 'center', color: '#888' }}>Loading dashboard...</div>;

    if (!stats) return <div style={{ padding: '2rem' }}>Error loading stats. Is the backend running?</div>;

    // Filter bookmarked questions (Simple matched by ID for SDE questions)
    // Note: Local/AI-ML questions aren't in this list yet, but SDE ones will work.
    const todoList = questions.filter(q => bookmarks.includes(q.id));

    return (
        <div style={{ animation: 'fadeIn 0.5s ease' }}>
            <h2 style={{ fontSize: '2rem', marginBottom: '1.5rem' }}>Dashboard</h2>

            {/* Overview Cards */}
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                gap: '1.5rem',
                marginBottom: '3rem'
            }}>
                <StatsCard
                    title="Questions Solved"
                    value={stats.overview.total_solved}
                    subtext={`Top ${((stats.overview.global_rank / 50000) * 100).toFixed(1)}%`}
                    icon="✅"
                />
                <StatsCard
                    title="Current Streak"
                    value={stats.overview.current_streak}
                    subtext="Days"
                    icon="🔥"
                />
                <StatsCard
                    title="Skill Score"
                    value="850"
                    subtext="Advanced"
                    icon="🏆"
                />
            </div>

            {/* Todo List Section */}
            <div style={{ marginBottom: '3rem' }}>
                <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>My Todo List 📌</h3>
                {todoList.length === 0 ? (
                    <div style={{
                        padding: '2rem',
                        border: '1px dashed var(--color-border)',
                        borderRadius: '8px',
                        textAlign: 'center',
                        color: 'var(--color-text-secondary)'
                    }}>
                        No bookmarks yet. Go to Practice and save some questions!
                    </div>
                ) : (
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
                        {todoList.map(q => (
                            <Card
                                key={q.id}
                                title={q.title}
                                description={q.question.substring(0, 50) + '...'}
                                icon="📝"
                                className="question-card"
                            >
                                <div style={{ marginTop: 'auto', paddingTop: '0.5rem' }}>
                                    <span style={{ fontSize: '0.8rem', color: '#F59E0B' }}>★ Saved</span>
                                </div>
                            </Card>
                        ))}
                    </div>
                )}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '2rem' }}>
                {/* Skill Progress */}
                <div style={{
                    background: 'var(--color-bg-card)',
                    padding: '1.5rem',
                    borderRadius: 'var(--radius-md)',
                    border: '1px solid var(--color-border)'
                }}>
                    <h3 style={{ marginBottom: '1.5rem', fontSize: '1.2rem' }}>Skill Proficiency</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
                        {stats.skills.map(skill => (
                            <div key={skill.name}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.4rem', fontSize: '0.9rem' }}>
                                    <span>{skill.name}</span>
                                    <span style={{ color: 'var(--color-text-secondary)' }}>{skill.score}%</span>
                                </div>
                                <div style={{
                                    height: '8px',
                                    background: 'rgba(255,255,255,0.1)',
                                    borderRadius: '4px',
                                    overflow: 'hidden'
                                }}>
                                    <div style={{
                                        height: '100%',
                                        width: `${skill.score}%`,
                                        background: skill.color,
                                        borderRadius: '4px',
                                        transition: 'width 1s ease-out'
                                    }} />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Skill Gap Analysis */}
                <div style={{
                    background: 'var(--color-bg-card)',
                    padding: '1.5rem',
                    borderRadius: 'var(--radius-md)',
                    border: '1px solid var(--color-border)'
                }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                        <h3 style={{ fontSize: '1.2rem' }}>Skill Gap Analysis</h3>
                        {onResetSkillGap && (
                            <button
                                onClick={onResetSkillGap}
                                style={{
                                    background: 'transparent',
                                    border: '1px solid var(--color-border)',
                                    color: 'var(--color-text-secondary)',
                                    padding: '0.35rem 0.7rem',
                                    borderRadius: '8px',
                                    cursor: 'pointer'
                                }}
                            >
                                Reset
                            </button>
                        )}
                    </div>
                    {weakConcepts.length === 0 ? (
                        <div style={{ color: 'var(--color-text-secondary)' }}>
                            No gaps yet. Mark questions as correct/needs work to build insights.
                        </div>
                    ) : (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            <div style={{ color: 'var(--color-text-secondary)' }}>
                                You struggle with {weakConcepts.slice(0, 2).map((item) => item.concept).join(' & ')}.
                            </div>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                                {weakConcepts.map((item) => (
                                    <span
                                        key={item.concept}
                                        style={{
                                            fontSize: '0.75rem',
                                            padding: '0.25rem 0.6rem',
                                            borderRadius: '999px',
                                            background: 'rgba(16, 185, 129, 0.15)',
                                            border: '1px solid rgba(16, 185, 129, 0.5)',
                                            color: '#10B981'
                                        }}
                                    >
                                        {item.concept}
                                    </span>
                                ))}
                            </div>
                            <div style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)' }}>
                                Roadmaps highlight these areas as Focus.
                            </div>
                        </div>
                    )}
                </div>

                {/* Misconception Signals */}
                <div style={{
                    background: 'var(--color-bg-card)',
                    padding: '1.5rem',
                    borderRadius: 'var(--radius-md)',
                    border: '1px solid var(--color-border)'
                }}>
                    <h3 style={{ marginBottom: '1.5rem', fontSize: '1.2rem' }}>Common Misconceptions</h3>
                    {misconceptions.length === 0 ? (
                        <div style={{ color: 'var(--color-text-secondary)' }}>
                            No misconception signals yet.
                        </div>
                    ) : (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                            {misconceptions.map((item) => (
                                <div key={item.label} style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--color-text-secondary)' }}>
                                    <span>{item.label}</span>
                                    <span style={{ color: 'var(--color-text-primary)' }}>{item.count}</span>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Activity (Simple Heatmap Mock) */}
                <div style={{
                    background: 'var(--color-bg-card)',
                    padding: '1.5rem',
                    borderRadius: 'var(--radius-md)',
                    border: '1px solid var(--color-border)'
                }}>
                    <h3 style={{ marginBottom: '1.5rem', fontSize: '1.2rem' }}>Recent Activity</h3>
                    <div style={{ display: 'flex', gap: '4px', alignItems: 'flex-end', height: '150px', paddingTop: '20px' }}>
                        {stats.recent_activity.map((day, i) => (
                            <div
                                key={i}
                                title={`${day.date}: ${day.count} problems`}
                                style={{
                                    flex: 1,
                                    background: day.count > 0 ? 'var(--color-accent-primary)' : 'rgba(255,255,255,0.05)',
                                    height: `${Math.max(10, day.count * 20)}%`, // Mock scaling
                                    borderRadius: '2px',
                                    opacity: day.count > 0 ? Math.min(1, 0.4 + (day.count * 0.1)) : 1,
                                    transition: 'height 0.3s ease'
                                }}
                            />
                        ))}
                    </div>
                    <div style={{ marginTop: '1rem', fontSize: '0.8rem', color: 'var(--color-text-secondary)', textAlign: 'center' }}>
                        Last 7 Days
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
