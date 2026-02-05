import React from 'react';

const Button = ({ children, onClick, variant = 'primary', className = '', ...props }) => {
    const getStyle = () => {
        const base = {
            padding: '0.625rem 1.25rem',
            borderRadius: 'var(--radius-md)',
            fontSize: 'var(--font-size-sm)',
            fontWeight: 600,
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.5rem',
            transition: 'var(--transition-base)',
        };

        if (variant === 'primary') return {
            ...base,
            background: 'var(--color-accent-primary)',
            color: 'white',
            boxShadow: '0 4px 12px var(--color-accent-shadow)',
        };
        if (variant === 'secondary') return {
            ...base,
            background: 'var(--color-input-bg)',
            border: '1px solid var(--color-border)',
            color: 'var(--color-text-primary)',
        };
        if (variant === 'ghost') return {
            ...base,
            background: 'transparent',
            color: 'var(--color-text-secondary)',
        };
        return base;
    };

    return (
        <button
            onClick={onClick}
            className={`btn ${className}`}
            style={getStyle()}
            {...props}
            onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)';
                if (variant === 'primary') {
                    e.currentTarget.style.filter = 'brightness(1.1)';
                    e.currentTarget.style.boxShadow = '0 6px 16px var(--color-accent-shadow-strong)';
                } else if (variant === 'secondary') {
                    e.currentTarget.style.borderColor = 'var(--color-glass-hover-border)';
                    e.currentTarget.style.background = 'var(--color-glass-hover-bg)';
                } else {
                    e.currentTarget.style.color = 'var(--color-text-primary)';
                }
            }}
            onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                const original = getStyle();
                e.currentTarget.style.filter = 'none';
                e.currentTarget.style.boxShadow = original.boxShadow || 'none';
                e.currentTarget.style.borderColor = original.border ? 'var(--color-border)' : 'none';
                e.currentTarget.style.background = original.background;
                e.currentTarget.style.color = original.color;
            }}
        >
            {children}
        </button>
    );
};


export default Button;
