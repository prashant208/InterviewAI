import React from 'react';

const StatsCard = ({ title, value, subtext, icon, trend }) => {
    return (
        <div style={{
            background: 'var(--color-bg-card)',
            borderRadius: 'var(--radius-md)',
            padding: '1.5rem',
            border: '1px solid var(--color-border)',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.5rem',
            position: 'relative',
            overflow: 'hidden'
        }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <span style={{ color: 'var(--color-text-secondary)', fontSize: '0.875rem' }}>{title}</span>
                {icon && <span style={{ fontSize: '1.25rem', opacity: 0.8 }}>{icon}</span>}
            </div>

            <div style={{ fontSize: '2.5rem', fontWeight: 700, lineHeight: 1 }}>
                {value}
            </div>

            {subtext && (
                <div style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)', marginTop: '0.25rem' }}>
                    {subtext}
                </div>
            )}

            {trend && (
                <div style={{
                    color: trend > 0 ? 'var(--color-success)' : 'var(--color-error)',
                    fontSize: '0.8rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.25rem'
                }}>
                    {trend > 0 ? '▲' : '▼'} {Math.abs(trend)}% this week
                </div>
            )}
        </div>
    );
};

export default StatsCard;
