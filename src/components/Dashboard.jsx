import {
    Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer,
    BarChart, Bar, XAxis, YAxis, Tooltip, Cell,
    LineChart, Line, CartesianGrid
} from 'recharts';
import { fetchUserDashboard, fetchBookmarks, fetchSDEQuestions, fetchUserActivity } from '../api';

const Dashboard = ({ weakConcepts = [], misconceptions = [], onResetSkillGap }) => {
    const [stats, setStats] = useState(null);
    const [bookmarks, setBookmarks] = useState([]);
    const [questions, setQuestions] = useState([]);
    const [activity, setActivity] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadDashboardData = async () => {
            setLoading(true);
            try {
                const [dashboardData, bookmarkIds, sdeData, activityData] = await Promise.all([
                    fetchUserDashboard(),
                    fetchBookmarks(),
                    fetchSDEQuestions(),
                    fetchUserActivity()
                ]);
                setStats(dashboardData);
                setBookmarks(bookmarkIds);
                setQuestions(sdeData);
                setActivity(activityData);
            } catch (err) {
                console.error("Failed to load dashboard data", err);
            } finally {
                setLoading(false);
            }
        };
        loadDashboardData();
    }, []);

    if (loading) return <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--color-text-secondary)' }}>Loading dashboard...</div>;
    if (!stats) return <div style={{ padding: '2rem' }}>Error loading stats.</div>;

    const todoList = questions.filter(q => bookmarks.includes(q.id));
    const radarData = stats.skills.map(s => ({ subject: s.name, A: s.score, fullMark: 100 }));

    // Format activity for LineChart (only interview scores)
    const chartData = activity
        .filter(a => a.type === 'interview')
        .map(a => ({ date: a.date, score: a.score }));

    return (
        <div style={{ animation: 'fadeIn 0.5s ease' }}>
            <h2 className="text-gradient" style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '2rem' }}>Experience Dashboard</h2>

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

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '2rem', marginBottom: '3rem' }}>
                {/* Skill Radar Chart */}
                <div className="glass" style={{
                    padding: '2rem',
                    borderRadius: 'var(--radius-lg)',
                    minHeight: '400px'
                }}>
                    <h3 style={{ marginBottom: '2rem', fontSize: '1.25rem', fontWeight: 700 }}>Skill Fingerprint</h3>
                    <div style={{ width: '100%', height: '300px' }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                                <PolarGrid stroke="var(--color-border)" />
                                <PolarAngleAxis dataKey="subject" tick={{ fill: 'var(--color-text-secondary)', fontSize: 12 }} />
                                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                                <Radar
                                    name="Score"
                                    dataKey="A"
                                    stroke="var(--color-accent-primary)"
                                    fill="var(--color-accent-primary)"
                                    fillOpacity={0.3}
                                />
                            </RadarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Performance Trend Chart */}
                <div className="glass" style={{
                    padding: '2rem',
                    borderRadius: 'var(--radius-lg)',
                    minHeight: '400px'
                }}>
                    <h3 style={{ marginBottom: '2rem', fontSize: '1.25rem', fontWeight: 700 }}>Performance Trend</h3>
                    <div style={{ width: '100%', height: '300px' }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={chartData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
                                <XAxis
                                    dataKey="date"
                                    tick={{ fill: 'var(--color-text-secondary)', fontSize: 10 }}
                                    axisLine={false}
                                    tickLine={false}
                                />
                                <YAxis
                                    domain={[0, 100]}
                                    tick={{ fill: 'var(--color-text-secondary)', fontSize: 10 }}
                                    axisLine={false}
                                    tickLine={false}
                                />
                                <Tooltip
                                    contentStyle={{ background: 'var(--color-bg-card)', border: '1px solid var(--color-border)', borderRadius: '8px' }}
                                    itemStyle={{ color: 'var(--color-accent-primary)' }}
                                />
                                <Line
                                    type="monotone"
                                    dataKey="score"
                                    stroke="var(--color-accent-primary)"
                                    strokeWidth={3}
                                    dot={{ r: 4, fill: 'var(--color-accent-primary)', strokeWidth: 2, stroke: 'var(--color-bg-main)' }}
                                    activeDot={{ r: 6, strokeWidth: 0 }}
                                />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '2rem', marginBottom: '3rem' }}>
                {/* Skill Gap Analysis (Moved below) */}
                <div className="glass" style={{
                    padding: '2rem',
                    borderRadius: 'var(--radius-lg)'
                }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                        <h3 style={{ fontSize: '1.25rem', fontWeight: 700 }}>Intelligent Gap Analysis</h3>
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
                        <div style={{ color: 'var(--color-text-secondary)', textAlign: 'center', padding: '2rem 0' }}>
                            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📈</div>
                            No gaps detected yet. Start practicing to generate insights.
                        </div>
                    ) : (
                        <div style={{ display: 'grid', gap: '1.25rem' }}>
                            <p style={{ color: 'var(--color-text-secondary)', lineHeight: 1.5 }}>
                                Our AI detected consistent weaknesses in <strong>{weakConcepts.slice(0, 2).map((item) => item.concept).join(' & ')}</strong>.
                            </p>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                                {weakConcepts.map((item) => (
                                    <span
                                        key={item.concept}
                                        style={{
                                            fontSize: '0.8rem',
                                            padding: '0.4rem 0.8rem',
                                            borderRadius: 'var(--radius-full)',
                                            background: 'var(--color-accent-soft)',
                                            border: '1px solid var(--color-accent-soft-border)',
                                            color: 'var(--color-accent-primary)',
                                            fontWeight: 600
                                        }}
                                    >
                                        Focus: {item.concept}
                                    </span>
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                {/* Interview Stats Card (New) */}
                <div className="glass" style={{ padding: '2rem', borderRadius: 'var(--radius-lg)' }}>
                    <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '1.5rem' }}>Session Insights</h3>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                        <div style={{ padding: '1rem', background: 'var(--color-input-bg)', borderRadius: 'var(--radius-md)', textAlign: 'center' }}>
                            <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--color-accent-primary)' }}>
                                {activity.filter(a => a.type === 'interview').length}
                            </div>
                            <div style={{ fontSize: '0.7rem', color: 'var(--color-text-secondary)', textTransform: 'uppercase' }}>Interviews Done</div>
                        </div>
                        <div style={{ padding: '1rem', background: 'var(--color-input-bg)', borderRadius: 'var(--radius-md)', textAlign: 'center' }}>
                            <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--color-success)' }}>
                                {Math.round(activity.filter(a => a.type === 'interview').reduce((acc, curr) => acc + curr.score, 0) / (activity.filter(a => a.type === 'interview').length || 1))}%
                            </div>
                            <div style={{ fontSize: '0.7rem', color: 'var(--color-text-secondary)', textTransform: 'uppercase' }}>Avg Score</div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Todo List Section */}
            <div style={{ marginBottom: '3rem' }}>
                <h3 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '1.5rem' }}>My Interview Todo 📌</h3>
                {todoList.length === 0 ? (
                    <div className="glass" style={{
                        padding: '3rem',
                        borderRadius: 'var(--radius-lg)',
                        textAlign: 'center',
                        color: 'var(--color-text-secondary)'
                    }}>
                        <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>🔖</div>
                        No bookmarks yet. Save questions for later review.
                    </div>
                ) : (
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.5rem' }}>
                        {todoList.map(q => (
                            <Card
                                key={q.id}
                                title={q.title}
                                description={q.question.substring(0, 80) + '...'}
                                className="question-card"
                            >
                                <div style={{ marginTop: 'auto', paddingTop: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--color-warning)' }}>SAVED FOR REVIEW</span>
                                    <div style={{
                                        fontSize: '0.7rem',
                                        padding: '0.2rem 0.5rem',
                                        background: 'var(--color-pill-bg)',
                                        borderRadius: '4px',
                                        color: q.difficulty === 'Easy' ? 'var(--color-success)' : q.difficulty === 'Medium' ? 'var(--color-warning)' : 'var(--color-error)'
                                    }}>
                                        {q.difficulty}
                                    </div>
                                </div>
                            </Card>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Dashboard;
