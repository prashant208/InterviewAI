export const articleDomains = [
    { id: 'sde', label: 'SDE' },
    { id: 'ai-ml', label: 'AI / ML' },
    { id: 'devops', label: 'DevOps' },
    { id: 'data-science', label: 'Data Science' }
];

export const curatedArticles = [
    {
        id: 'sde-001',
        title: 'Designing Reliable APIs at Scale',
        source: 'Company Engineering Blog',
        date: '2026-01-15',
        domains: ['sde'],
        url: 'https://example.com/engineering/reliable-apis',
        summary: 'Patterns for rate limiting, retries, and backward-compatible versioning.',
        pinned: false
    },
    {
        id: 'ai-ml-001',
        title: 'Fine-Tuning LLMs with Safety Guardrails',
        source: 'AI Newsletter',
        date: '2026-01-20',
        domains: ['ai-ml'],
        url: 'https://example.com/newsletter/llm-guardrails',
        summary: 'A practical overview of alignment techniques, evals, and red teaming.',
        pinned: false
    },
    {
        id: 'devops-001',
        title: 'Kubernetes Cost Optimization Playbook',
        source: 'Cloud Provider Blog',
        date: '2026-01-10',
        domains: ['devops'],
        url: 'https://example.com/blog/k8s-costs',
        summary: 'Rightsizing, autoscaling strategies, and cluster efficiency tips.',
        pinned: false
    },
    {
        id: 'data-001',
        title: 'Experiment Design for Product Teams',
        source: 'Data Science Newsletter',
        date: '2026-01-05',
        domains: ['data-science'],
        url: 'https://example.com/newsletter/experiments',
        summary: 'Choosing primary metrics, guardrails, and interpreting results.',
        pinned: false
    }
];
