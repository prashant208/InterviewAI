import React from 'react';

const Card = ({ title, description, icon, onClick, onBookmark, isBookmarked, children, className = '' }) => {
    return (
        <div
            onClick={onClick}
            style={{
                background: 'var(--color-bg-card)',
                borderRadius: 'var(--radius-md)',
                padding: 'var(--spacing-lg)',
                border: '1px solid var(--color-border)',
                cursor: onClick ? 'pointer' : 'default',
                transition: 'transform 0.2s ease, border-color 0.2s ease',
                display: 'flex',
                flexDirection: 'column',
                gap: 'var(--spacing-sm)',
                backdropFilter: 'blur(10px)',
                WebkitBackdropFilter: 'blur(10px)',
                position: 'relative' // For absolute positioning of bookmark
            }}
            className={className}
            onMouseEnter={(e) => {
                if (onClick) {
                    e.currentTarget.style.transform = 'translateY(-4px)';
                    e.currentTarget.style.borderColor = 'var(--color-accent-primary)';
                }
            }}
            onMouseLeave={(e) => {
                if (onClick) {
                    e.currentTarget.style.transform = 'none';
                    e.currentTarget.style.borderColor = 'var(--color-border)';
                }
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
                        top: '1rem',
                        right: '1rem',
                        background: 'transparent',
                        border: 'none',
                        color: isBookmarked ? '#F59E0B' : 'var(--color-text-secondary)',
                        fontSize: '1.2rem',
                        cursor: 'pointer',
                        zIndex: 2,
                        transition: 'transform 0.2s'
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.2)'}
                    onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                    title={isBookmarked ? "Remove from Todo" : "Add to Todo"}
                >
                    {isBookmarked ? '★' : '☆'}
                </button>
            )}

            {icon && <div style={{ fontSize: '2rem', marginBottom: 'var(--spacing-xs)' }}>{icon}</div>}
            {title && <h3 style={{ fontSize: 'var(--font-size-lg)', color: 'var(--color-text-primary)' }}>{title}</h3>}
            {description && <p style={{ color: 'var(--color-text-secondary)', lineHeight: 1.5 }}>{description}</p>}
            {children}
        </div>
    );
};

export default Card;
