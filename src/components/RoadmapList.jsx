import React from 'react';
import Card from './Card';

const RoadmapList = ({ tracks, onSelect }) => {
    return (
        <div>
            <h2 style={{ fontSize: '2rem', marginBottom: '0.75rem' }}>Learning Roadmaps 🗺️</h2>
            <p style={{ color: 'var(--color-text-secondary)', marginBottom: '2rem' }}>
                Choose a career track to view the step-by-step flowchart.
            </p>
            <div
                style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(3, minmax(240px, 1fr))',
                    gap: '1.5rem'
                }}
            >
                {tracks.map((track) => (
                    <Card
                        key={track.id}
                        title={track.title}
                        description={track.description}
                        icon={track.icon}
                        onClick={() => onSelect(track.id)}
                    >
                        <div style={{ height: '3px', width: '42px', background: track.accentColor, borderRadius: '999px', marginTop: '0.3rem' }} />
                        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginTop: '0.5rem' }}>
                            {track.tags.map((tag) => (
                                <span
                                    key={tag}
                                    style={{
                                        fontSize: '0.7rem',
                                        padding: '0.2rem 0.45rem',
                                        borderRadius: '999px',
                                        background: 'rgba(255,255,255,0.08)',
                                        color: 'var(--color-text-secondary)'
                                    }}
                                >
                                    {tag}
                                </span>
                            ))}
                        </div>
                    </Card>
                ))}
            </div>
        </div>
    );
};

export default RoadmapList;
