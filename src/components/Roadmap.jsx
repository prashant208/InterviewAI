import React from 'react';

const Roadmap = ({ data, title, icon, accentColor = 'var(--color-accent-primary)', priorityConcepts = [], onPathSelect }) => {
    if (!data || data.length === 0) {
        return <div style={{ padding: '1rem', color: 'var(--color-text-secondary)' }}>No roadmap data available.</div>;
    }

    const normalizedPriority = priorityConcepts
        .map((item) => item.concept || item)
        .map((item) => item.toLowerCase())
        .map((item) => item.replace(/-/g, ' '));
    const matchesPriority = (step) => {
        const haystack = `${step.name} ${step.description}`.toLowerCase();
        return normalizedPriority.some((concept) => haystack.includes(concept));
    };

    const sortedData = normalizedPriority.length === 0 ? data : data
        .map((module) => {
            const steps = [...module.steps];
            steps.sort((a, b) => {
                const aPriority = matchesPriority(a) ? 1 : 0;
                const bPriority = matchesPriority(b) ? 1 : 0;
                return bPriority - aPriority;
            });
            const priorityCount = steps.filter(matchesPriority).length;
            return { ...module, steps, priorityCount };
        })
        .sort((a, b) => b.priorityCount - a.priorityCount);

    let stepCounter = 0;

    return (
        <div style={{ marginBottom: '2rem' }}>
            <h3 style={{ fontSize: '1.4rem', marginBottom: '1rem', color: 'var(--color-text-secondary)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                {icon && <span style={{ fontSize: '1.2rem' }}>{icon}</span>}
                {title}
            </h3>
            {priorityConcepts.length > 0 && (
                <div style={{ marginBottom: '1rem', color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
                    Focus next: {priorityConcepts.slice(0, 3).map((item) => item.concept || item).join(', ')}
                </div>
            )}
            <div
                style={{
                    display: 'grid',
                    gridAutoFlow: 'column',
                    gridAutoColumns: 'minmax(240px, 1fr)',
                    gap: '2.5rem',
                    overflowX: 'auto',
                    paddingBottom: '1rem'
                }}
            >
                {sortedData.map((module, index) => (
                    <div key={module.id} style={{ minWidth: '240px', position: 'relative' }}>
                        {index < data.length - 1 && (
                            <div
                                style={{
                                    position: 'absolute',
                                    right: '-1.9rem',
                                    top: '14px',
                                    width: '1.9rem',
                                    height: '20px',
                                    opacity: 0,
                                    animation: 'roadmapLineIn 0.4s ease forwards',
                                    animationDelay: `${index * 0.15 + 0.1}s`
                                }}
                            >
                                <svg width="100%" height="100%" viewBox="0 0 32 20" preserveAspectRatio="none">
                                    <line x1="0" y1="10" x2="26" y2="10" stroke={accentColor} strokeWidth="2" />
                                    <path d="M26 4 L32 10 L26 16" fill="none" stroke={accentColor} strokeWidth="2" />
                                </svg>
                            </div>
                        )}
                        <h4
                            style={{
                                marginBottom: '0.8rem',
                                color: accentColor,
                                opacity: 0,
                                transform: 'translateY(8px)',
                                animation: 'roadmapTitleIn 0.4s ease forwards',
                                animationDelay: `${index * 0.15}s`
                            }}
                        >
                            {module.title}
                        </h4>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', position: 'relative', paddingLeft: '28px' }}>
                            <div
                                style={{
                                    position: 'absolute',
                                    left: '12px',
                                    top: '6px',
                                    bottom: '6px',
                                    width: '2px',
                                    background: accentColor,
                                    opacity: 0,
                                    animation: 'roadmapLineIn 0.5s ease forwards',
                                    animationDelay: `${index * 0.15 + 0.05}s`
                                }}
                            />

                            {module.steps.map((step, stepIndex) => {
                                const delay = stepCounter * 0.08;
                                stepCounter += 1;
                                const isPriority = matchesPriority(step);
                                return (
                                <div key={step.id} style={{ position: 'relative' }}>
                                    <div
                                        onClick={() => onPathSelect?.(step.name)}
                                        style={{
                                            padding: '0.9rem',
                                            background: isPriority ? 'var(--color-success-soft)' : 'var(--color-bg-card)',
                                            border: `1px solid ${accentColor}`,
                                            borderRadius: '12px',
                                            cursor: onPathSelect ? 'pointer' : 'default',
                                            display: 'flex',
                                            alignItems: 'flex-start',
                                            gap: '0.9rem',
                                            transition: 'transform 0.2s, border-color 0.2s',
                                            opacity: 0,
                                            transform: 'translateY(12px)',
                                            animation: 'roadmapNodeIn 0.5s ease forwards',
                                            animationDelay: `${delay}s`
                                        }}
                                        onMouseEnter={(e) => { e.currentTarget.style.borderColor = accentColor; }}
                                        onMouseLeave={(e) => { e.currentTarget.style.borderColor = accentColor; }}
                                    >
                                        <div style={{
                                            width: '30px',
                                            height: '30px',
                                            borderRadius: '10px',
                                            background: 'var(--color-input-bg)',
                                            border: `2px solid ${accentColor}`,
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            fontSize: '0.7rem',
                                            flexShrink: 0
                                        }}>
                                            {stepIndex + 1}
                                        </div>
                                        <div>
                                            <div style={{ fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                                                {step.name}
                                                {isPriority && (
                                                    <span
                                                        style={{
                                                            fontSize: '0.65rem',
                                                            padding: '0.1rem 0.4rem',
                                                            borderRadius: '999px',
                                                            background: 'var(--color-success-soft)',
                                                            color: 'var(--color-success)',
                                                            border: '1px solid var(--color-success)'
                                                        }}
                                                    >
                                                        Focus
                                                    </span>
                                                )}
                                            </div>
                                            <div style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)' }}>{step.description}</div>
                                        </div>
                                    </div>
                                    {stepIndex < module.steps.length - 1 && (
                                        <div
                                            style={{
                                                position: 'absolute',
                                                left: '6px',
                                                bottom: '-1.1rem',
                                                width: '16px',
                                                height: '16px',
                                                opacity: 0,
                                                animation: 'roadmapLineIn 0.4s ease forwards',
                                                animationDelay: `${delay + 0.1}s`
                                            }}
                                        >
                                            <svg width="100%" height="100%" viewBox="0 0 16 16">
                                                <path d="M2 2 L14 14" stroke={accentColor} strokeWidth="2" />
                                                <path d="M14 6 L14 14 L6 14" fill="none" stroke={accentColor} strokeWidth="2" />
                                            </svg>
                                        </div>
                                    )}
                                </div>
                            );
                            })}
                        </div>
                    </div>
                ))}
            </div>
            <style>{`
                @keyframes roadmapNodeIn {
                    to { opacity: 1; transform: translateY(0); }
                }
                @keyframes roadmapLineIn {
                    to { opacity: 1; }
                }
                @keyframes roadmapTitleIn {
                    to { opacity: 1; transform: translateY(0); }
                }
            `}</style>
        </div>
    );
};

export default Roadmap;
