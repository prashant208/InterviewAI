import React from 'react';

const Card = ({ title, description, icon, onClick, onBookmark, isBookmarked, children, className = '' }) => {
    return (
        <div
            onClick={onClick}
            className={`glass ${onClick ? 'glass-hover' : ''} ${className}`}
            style={{
                borderRadius: 'var(--radius-lg)',
                padding: 'var(--spacing-lg)',
                cursor: onClick ? 'pointer' : 'default',
                display: 'flex',
                flexDirection: 'column',
                gap: 'var(--spacing-sm)',
                position: 'relative',
                height: '100%',
                transition: 'var(--transition-base)'
            }}
        >
            {onBookmark && (
                <button
                    onClick={(e) => {
                        e.stopPropagation();
                        onBookmark();
                    }}
                    style={{
                        position: 'absolute',
                        top: '1.25rem',
                        right: '1.25rem',
                        background: 'var(--color-input-bg)',
                        width: '32px',
                        height: '32px',
                        borderRadius: 'var(--radius-full)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        border: '1px solid var(--color-border)',
                        color: isBookmarked ? 'var(--color-warning)' : 'var(--color-text-secondary)',
                        fontSize: '1rem',
                        zIndex: 2,
                    }}
                    title={isBookmarked ? "Remove Bookmark" : "Add Bookmark"}
                >
                    {isBookmarked ? '★' : '☆'}
                </button>
            )}

            {icon && <div style={{ fontSize: '2.5rem', marginBottom: 'var(--spacing-xs)' }}>{icon}</div>}
            <div style={{ flex: 1 }}>
                {title && <h3 style={{ fontSize: 'var(--font-size-lg)', color: 'var(--color-text-primary)', fontWeight: 700, marginBottom: '0.5rem' }}>{title}</h3>}
                {description && <p style={{ color: 'var(--color-text-secondary)', fontSize: 'var(--font-size-sm)', lineHeight: 1.6 }}>{description}</p>}
            </div>
            {children}
        </div>
    );
};


export default Card;
