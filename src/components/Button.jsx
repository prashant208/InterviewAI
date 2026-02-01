import React from 'react';

const Button = ({ children, onClick, variant = 'primary', className = '' }) => {
    const baseStyles = "px-6 py-2 rounded-lg font-medium transition-all duration-300 transform active:scale-95";

    const variants = {
        primary: "bg-accent-primary text-white hover:bg-opacity-90 shadow-lg shadow-accent-primary/20",
        secondary: "bg-bg-card border border-border text-text-primary hover:border-accent-secondary hover:text-accent-secondary",
        ghost: "bg-transparent text-text-secondary hover:text-white"
    };

    // Note: We are using inline styles or utility classes if we had a utility library. 
    // Since we are using vanilla CSS with variables, I'll use a style object map for simplicity 
    // or just rely on the classNames if I were using Tailwind.
    // BUT the prompt said "Vanilla CSS". 
    // So I will convert these "classes" logic to inline styles or CSS modules. 
    // FOR NOW, I will use a simple approach with inline styles for dynamic parts and standard classes.
    // Actually, to keep it clean, let's create a corresponding CSS file or use style objects.

    // Let's go with a hybrid: Styles in JS for the dynamic parts using our variables.

    const getStyle = () => {
        if (variant === 'primary') return {
            background: 'var(--color-accent-primary)',
            color: 'white',
            boxShadow: '0 4px 14px 0 rgba(109, 40, 217, 0.3)'
        };
        if (variant === 'secondary') return {
            background: 'var(--color-bg-card)',
            border: '1px solid var(--color-border)',
            color: 'var(--color-text-primary)'
        };
        return {
            background: 'transparent',
            color: 'var(--color-text-secondary)'
        };
    };

    return (
        <button
            onClick={onClick}
            className={`btn ${className}`}
            style={{
                padding: '0.75rem 1.5rem',
                borderRadius: 'var(--radius-sm)',
                fontSize: 'var(--font-size-base)',
                fontWeight: 600,
                transition: 'all 0.2s ease',
                ...getStyle()
            }}
            onMouseEnter={(e) => {
                if (variant === 'secondary') {
                    e.target.style.borderColor = 'var(--color-accent-secondary)';
                    e.target.style.color = 'var(--color-accent-secondary)';
                }
                e.target.style.transform = 'translateY(-1px)';
            }}
            onMouseLeave={(e) => {
                e.target.style.transform = 'none';
                const styles = getStyle(); // Reset
                e.target.style.borderColor = styles.border || 'none';
                e.target.style.color = styles.color;
            }}
        >
            {children}
        </button>
    );
};

export default Button;
