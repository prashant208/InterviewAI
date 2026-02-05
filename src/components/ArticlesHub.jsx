import React, { useMemo, useState } from 'react';
import Card from './Card';
import { articleDomains, curatedArticles } from '../data/curatedArticles';

const ArticlesHub = () => {
    const [activeDomain, setActiveDomain] = useState('all');
    const [viewMode, setViewMode] = useState('cards');
    const [sortMode, setSortMode] = useState('newest');
    const articles = curatedArticles;
    const filtered = useMemo(() => {
        const scoped = activeDomain === 'all'
            ? articles
            : articles.filter((article) => article.domains.includes(activeDomain));
        const sorted = [...scoped].sort((a, b) => (
            new Date(b.date).getTime() - new Date(a.date).getTime()
        ));
        return sorted;
    }, [activeDomain, articles, sortMode]);

    return (
        <div style={{ animation: 'fadeIn 0.4s ease' }}>
            <h2 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Latest Articles & Papers 📰</h2>
            <p style={{ color: 'var(--color-text-secondary)', marginBottom: '1.5rem' }}>
                Curated picks across engineering, AI/ML, DevOps, and data science.
            </p>

            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', marginBottom: '1.5rem' }}>
                <button
                    onClick={() => setActiveDomain('all')}
                    style={{
                        background: activeDomain === 'all' ? 'var(--color-accent-primary)' : 'transparent',
                        border: '1px solid var(--color-border)',
                        color: activeDomain === 'all' ? 'var(--color-on-accent)' : 'var(--color-text-secondary)',
                        padding: '0.35rem 0.75rem',
                        borderRadius: '999px',
                        cursor: 'pointer'
                    }}
                >
                    All
                </button>
                {articleDomains.map((domain) => (
                    <button
                        key={domain.id}
                        onClick={() => setActiveDomain(domain.id)}
                        style={{
                            background: activeDomain === domain.id ? 'var(--color-accent-primary)' : 'transparent',
                            border: '1px solid var(--color-border)',
                            color: activeDomain === domain.id ? 'var(--color-on-accent)' : 'var(--color-text-secondary)',
                            padding: '0.35rem 0.75rem',
                            borderRadius: '999px',
                            cursor: 'pointer'
                        }}
                    >
                        {domain.label}
                    </button>
                ))}
                <div style={{ marginLeft: 'auto', display: 'flex', gap: '0.6rem', alignItems: 'center' }}>
                    <div style={{ color: 'var(--color-text-secondary)', fontSize: '0.85rem' }}>
                        Sorted by newest
                    </div>
                    <button
                        onClick={() => setViewMode((prev) => (prev === 'cards' ? 'list' : 'cards'))}
                        style={{
                            background: 'transparent',
                            border: '1px solid var(--color-border)',
                            color: 'var(--color-text-secondary)',
                            padding: '0.35rem 0.75rem',
                            borderRadius: '8px',
                            cursor: 'pointer'
                        }}
                    >
                        {viewMode === 'cards' ? 'List view' : 'Card view'}
                    </button>
                </div>
            </div>

            {filtered.length === 0 && (
                <div style={{ color: 'var(--color-text-secondary)' }}>
                    No articles yet for this domain. Add one in `src/data/curatedArticles.js`.
                </div>
            )}

            <div
                style={{
                    display: viewMode === 'cards' ? 'grid' : 'flex',
                    gridTemplateColumns: viewMode === 'cards' ? 'repeat(auto-fit, minmax(280px, 1fr))' : undefined,
                    flexDirection: viewMode === 'list' ? 'column' : undefined,
                    gap: '1.5rem'
                }}
            >
                {filtered.map((article) => (
                    <Card
                        key={article.id}
                        title={article.title}
                        description={article.summary}
                    >
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                            <div style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)' }}>
                                {article.source} • {article.date}
                            </div>
                            <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                                {article.domains.map((domainId) => {
                                    const label = articleDomains.find((d) => d.id === domainId)?.label || domainId;
                                    return (
                                        <span
                                            key={domainId}
                                            style={{
                                                fontSize: '0.7rem',
                                                padding: '0.2rem 0.5rem',
                                                borderRadius: '999px',
                                                background: 'var(--color-pill-bg)',
                                                color: 'var(--color-text-secondary)'
                                            }}
                                        >
                                            {label}
                                        </span>
                                    );
                                })}
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                                <a
                                    href={article.url}
                                    target="_blank"
                                    rel="noreferrer"
                                    style={{ fontSize: '0.85rem', color: 'var(--color-accent-primary)' }}
                                >
                                    Read →
                                </a>
                            </div>
                        </div>
                    </Card>
                ))}
            </div>
        </div>
    );
};

export default ArticlesHub;
