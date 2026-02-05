import React from 'react';

const Layout = ({ children, currentView, onNavigate, theme, onToggleTheme }) => {
    const isDark = theme === 'dark';
    return (
        <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
            <header className="glass" style={{
                padding: 'var(--spacing-md) 0',
                position: 'sticky',
                top: 0,
                zIndex: 100,
                borderTop: 'none',
                borderLeft: 'none',
                borderRight: 'none',
                borderRadius: 0
            }}>
                <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1.5rem' }}>
                    <div
                        onClick={() => onNavigate('home')}
                        style={{ cursor: 'pointer', fontWeight: 800, fontSize: 'var(--font-size-xl)', letterSpacing: '-0.04em' }}
                    >
                        Interview <span style={{ color: 'var(--color-accent-primary)' }}>AI</span>
                    </div>
                    <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
                        <nav style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
                            {[
                                { id: 'dashboard', label: 'Dashboard' },
                                { id: 'roadmap', label: 'Roadmap' },
                                { id: 'articles', label: 'Knowledge' },
                                { id: 'interview', label: 'Mock Interview' },
                                { id: 'home', label: 'Practice' }
                            ].map((item) => (
                                <a
                                    key={item.id}
                                    href="#"
                                    onClick={(e) => { e.preventDefault(); onNavigate(item.id); }}
                                    style={{
                                        color: currentView === item.id ? 'var(--color-text-primary)' : 'var(--color-text-secondary)',
                                        fontWeight: currentView === item.id ? 600 : 500,
                                        fontSize: 'var(--font-size-sm)',
                                        transition: 'var(--transition-base)',
                                        position: 'relative',
                                        padding: '0.5rem 0'
                                    }}
                                >
                                    {item.label}
                                    {currentView === item.id && (
                                        <div style={{
                                            position: 'absolute',
                                            bottom: 0,
                                            left: 0,
                                            right: 0,
                                            height: '2px',
                                            background: 'var(--color-accent-primary)',
                                            borderRadius: 'var(--radius-full)'
                                        }} />
                                    )}
                                </a>
                            ))}
                        </nav>
                        <button
                            onClick={onToggleTheme}
                            className="glass-hover"
                            style={{
                                background: 'var(--color-bg-card)',
                                color: 'var(--color-text-primary)',
                                border: '1px solid var(--color-border)',
                                borderRadius: '999px',
                                width: '38px',
                                height: '38px',
                                display: 'inline-flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: '1rem',
                                fontWeight: 600
                            }}
                            aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
                            title={`Switch to ${isDark ? 'light' : 'dark'} mode`}
                        >
                            {isDark ? '☀️' : '🌙'}
                        </button>
                    </div>
                </div>
            </header>
            <main className="container animate-fade-in" style={{ flex: 1, padding: 'var(--spacing-xl) var(--spacing-sm)', width: '100%' }}>
                {children}
            </main>
        </div>
    );
};


export default Layout;
