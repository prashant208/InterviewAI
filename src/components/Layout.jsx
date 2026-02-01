import React from 'react';

const Layout = ({ children, currentView, onNavigate }) => {
    return (
        <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
            <header style={{
                padding: 'var(--spacing-md) var(--spacing-lg)',
                borderBottom: '1px solid var(--color-border)',
                background: 'rgba(10, 10, 15, 0.8)',
                backdropFilter: 'blur(8px)',
                WebkitBackdropFilter: 'blur(8px)',
                position: 'sticky',
                top: 0,
                zIndex: 10,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
            }}>
                <div style={{ fontWeight: 700, fontSize: 'var(--font-size-lg)', letterSpacing: '-0.02em' }}>
                    Interview <span style={{ color: 'var(--color-accent-primary)' }}>AI</span>
                </div>
                <nav style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
                    <a href="#" onClick={(e) => { e.preventDefault(); onNavigate('dashboard'); }} style={{ color: currentView === 'dashboard' ? 'var(--color-text-primary)' : 'var(--color-text-secondary)', fontWeight: currentView === 'dashboard' ? 600 : 400, fontSize: '0.9rem', transition: 'color 0.2s' }}>Dashboard</a>
                    <a href="#" onClick={(e) => { e.preventDefault(); onNavigate('roadmap'); }} style={{ color: currentView === 'roadmap' ? 'var(--color-text-primary)' : 'var(--color-text-secondary)', fontWeight: currentView === 'roadmap' ? 600 : 400, fontSize: '0.9rem', transition: 'color 0.2s' }}>Roadmap</a>
                    <a href="#" onClick={(e) => { e.preventDefault(); onNavigate('articles'); }} style={{ color: currentView === 'articles' ? 'var(--color-text-primary)' : 'var(--color-text-secondary)', fontWeight: currentView === 'articles' ? 600 : 400, fontSize: '0.9rem', transition: 'color 0.2s' }}>Articles</a>
                    <a href="#" onClick={(e) => { e.preventDefault(); onNavigate('interview'); }} style={{ color: currentView === 'interview' ? 'var(--color-text-primary)' : 'var(--color-text-secondary)', fontWeight: currentView === 'interview' ? 600 : 400, fontSize: '0.9rem', transition: 'color 0.2s' }}>Interview</a>
                    <a href="#" onClick={(e) => { e.preventDefault(); onNavigate('home'); }} style={{ color: currentView === 'home' ? 'var(--color-text-primary)' : 'var(--color-text-secondary)', fontWeight: currentView === 'home' ? 600 : 400, fontSize: '0.9rem', transition: 'color 0.2s' }}>Practice</a>
                </nav>
            </header>
            <main style={{ flex: 1, padding: 'var(--spacing-lg)', maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
                {children}
            </main>
        </div>
    );
};

export default Layout;
