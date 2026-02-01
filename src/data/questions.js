export const categories = [
    {
        id: 'sde',
        title: 'Software Development Engineering',
        description: 'Master algorithms, system design, and core CS concepts.',
        icon: '💻',
        topics: ['Algorithms', 'Data Structures', 'System Design']
    },
    {
        id: 'ai-ml',
        title: 'AI / ML Engineering',
        description: 'Deep dive into machine learning, neural networks, and model deployment.',
        icon: '🤖',
        topics: ['Machine Learning', 'Deep Learning', 'NLP']
    },
    {
        id: 'devops',
        title: 'DevOps Engineering',
        description: 'Build, deploy, and scale systems with automation and cloud tooling.',
        icon: '🛠️',
        topics: ['CI/CD', 'Cloud', 'Infrastructure']
    },
    {
        id: 'data-science',
        title: 'Data Science',
        description: 'Analyze data, run experiments, and communicate insights.',
        icon: '📊',
        topics: ['SQL', 'EDA', 'Experimentation']
    }
];

export const questions = {
    sde: [
        {
            id: 1,
            topic: 'Algorithms',
            title: 'Two Sum',
            difficulty: 'Easy',
            question: 'Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.',
            answer: 'Use a hash map to store the difference between the target and the current number. Iterate through the array, check if difference exists in map.',
            concepts: ['hashing', 'arrays', 'time-complexity'],
            code_stub: {
                python: 'def two_sum(nums, target):\n    # Your code here\n    pass',
                javascript: 'function twoSum(nums, target) {\n  // Your code here\n  return [];\n}',
                java: 'class Solution {\n    int[] twoSum(int[] nums, int target) {\n        // Your code here\n        return new int[0];\n    }\n}',
                cpp: '#include <vector>\nusing namespace std;\n\nvector<int> twoSum(vector<int>& nums, int target) {\n    // Your code here\n    return {};\n}'
            }
        },
        {
            id: 2,
            topic: 'System Design',
            title: 'Design URL Shortener',
            difficulty: 'Medium',
            question: 'Design a system like TinyURL within a given constraints of traffic and scale.',
            answer: 'Key components: API Gateway, Service (hashing logic), Database (NoSQL for scalability), Cache (Redis).',
            concepts: ['system-design', 'scalability', 'caching'],
            code_stub: {
                python: '# Write your system design approach here',
                javascript: '// Write your system design approach here',
                java: '// Write your system design approach here',
                cpp: '// Write your system design approach here'
            }
        }
    ],
    'ai-ml': [
        {
            id: 101,
            topic: 'Machine Learning',
            title: 'Bias vs Variance',
            difficulty: 'Medium',
            question: 'Explain the Bias-Variance tradeoff in machine learning.',
            answer: 'Bias is error due to overly simplistic assumptions (underfitting). Variance is error due to too much complexity (overfitting). Goal is to find the sweet spot.',
            concepts: ['bias-variance', 'model-evaluation'],
            code_stub: '# Write your explanation or pseudocode here'
        },
        {
            id: 102,
            topic: 'Deep Learning',
            title: 'Vanishing Gradients',
            difficulty: 'Hard',
            question: 'What is the vanishing gradient problem and how do you fix it?',
            answer: 'Gradients become too small during backprop in deep networks. Fixes: ReLU activation, Batch Normalization, Residual Connections (ResNets).',
            concepts: ['backpropagation', 'optimization', 'deep-learning'],
            code_stub: '# Write your explanation or pseudocode here'
        }
    ],
    devops: [
        {
            id: 201,
            topic: 'CI/CD',
            title: 'Build a CI Pipeline',
            difficulty: 'Medium',
            question: 'Describe a basic CI pipeline for a Node.js service including tests and linting.',
            answer: 'Use a CI runner to install deps, run lint/tests, build artifacts, and fail on test errors.',
            concepts: ['ci-cd', 'testing', 'automation'],
            code_stub: {
                python: '# Outline the pipeline steps here',
                javascript: '// Outline the pipeline steps here',
                java: '// Outline the pipeline steps here',
                cpp: '// Outline the pipeline steps here'
            }
        },
        {
            id: 202,
            topic: 'Cloud',
            title: 'Design a Monitoring Stack',
            difficulty: 'Medium',
            question: 'Design a monitoring stack for a microservices system (metrics, logs, alerts).',
            answer: 'Metrics via Prometheus, dashboards with Grafana, logs with ELK/Opensearch, alerts via Alertmanager.',
            concepts: ['observability', 'monitoring', 'logging'],
            code_stub: {
                python: '# Draft a monitoring architecture here',
                javascript: '// Draft a monitoring architecture here',
                java: '// Draft a monitoring architecture here',
                cpp: '// Draft a monitoring architecture here'
            }
        },
        {
            id: 203,
            topic: 'Infrastructure',
            title: 'Kubernetes Deployment',
            difficulty: 'Easy',
            question: 'Explain the core fields in a Kubernetes Deployment and how rolling updates work.',
            answer: 'Key fields: replicas, selector, template (labels, containers). Rolling updates replace pods gradually.',
            concepts: ['kubernetes', 'deployments', 'infrastructure'],
            code_stub: {
                python: '# Describe the deployment fields here',
                javascript: '// Describe the deployment fields here',
                java: '// Describe the deployment fields here',
                cpp: '// Describe the deployment fields here'
            }
        },
        {
            id: 204,
            topic: 'Reliability',
            title: 'SLOs and Error Budgets',
            difficulty: 'Hard',
            question: 'Define SLOs and error budgets for a high-traffic API. What trade-offs do they drive?',
            answer: 'SLOs set reliability targets; error budgets allow controlled risk for releases and experiments.',
            concepts: ['reliability', 'slo', 'incident-response'],
            code_stub: {
                python: '# Define SLOs and error budgets here',
                javascript: '// Define SLOs and error budgets here',
                java: '// Define SLOs and error budgets here',
                cpp: '// Define SLOs and error budgets here'
            }
        }
    ],
    'data-science': [
        {
            id: 301,
            topic: 'SQL',
            title: 'Customer Retention Query',
            difficulty: 'Easy',
            question: 'Write a SQL query to compute 30-day retention for a mobile app.',
            answer: 'Join users with activity table, filter by cohort date, then count activity within 30 days.',
            concepts: ['sql', 'retention', 'analytics'],
            code_stub: '# Write your SQL or pseudocode here'
        },
        {
            id: 302,
            topic: 'Experimentation',
            title: 'A/B Test Design',
            difficulty: 'Medium',
            question: 'Design an A/B test for a new onboarding flow. Define metrics and guardrails.',
            answer: 'Primary: activation rate; guardrails: churn, latency. Randomize by user and analyze with significance testing.',
            concepts: ['experimentation', 'metrics', 'statistics'],
            code_stub: '# Write your experiment design here'
        },
        {
            id: 303,
            topic: 'EDA',
            title: 'Exploratory Analysis Plan',
            difficulty: 'Medium',
            question: 'Outline an EDA plan for a churn dataset. What charts and checks do you run?',
            answer: 'Check missingness, distributions, correlations, target leakage; use histograms, box plots, and cohort charts.',
            concepts: ['eda', 'data-quality', 'visualization'],
            code_stub: '# Outline the EDA plan here'
        },
        {
            id: 304,
            topic: 'Modeling',
            title: 'Feature Selection',
            difficulty: 'Hard',
            question: 'How would you select features for a churn model with hundreds of variables?',
            answer: 'Use domain knowledge, regularization (L1), tree-based importance, and cross-validated selection.',
            concepts: ['feature-selection', 'regularization', 'modeling'],
            code_stub: '# Describe your feature selection approach here'
        }
    ]
};
