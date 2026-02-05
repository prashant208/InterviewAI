# In-memory storage
questions = {
    "sde": [
        {
            "id": 1,
            "topic": "Algorithms",
            "title": "Two Sum",
            "difficulty": "Easy",
            "question": "Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.",
            "answer": "Use a hash map to store the difference between the target and the current number. Iterate through the array, check if difference exists in map.",
            "concepts": ["hashing", "arrays", "time-complexity"],
            "code_stub": {
                "python": "def two_sum(nums, target):\n    # Your code here\n    pass",
                "javascript": "function twoSum(nums, target) {\n  // Your code here\n  return [];\n}",
                "java": "class Solution {\n    int[] twoSum(int[] nums, int target) {\n        // Your code here\n        return new int[0];\n    }\n}",
                "cpp": "#include <vector>\nusing namespace std;\n\nvector<int> twoSum(vector<int>& nums, int target) {\n    // Your code here\n    return {};\n}"
            }
        },
        {
            "id": 2,
            "topic": "System Design",
            "title": "Design URL Shortener",
            "difficulty": "Medium",
            "question": "Design a system like TinyURL within a given constraints of traffic and scale.",
            "answer": "Key components: API Gateway, Service (hashing logic), Database (NoSQL for scalability), Cache (Redis).",
            "concepts": ["system-design", "scalability", "caching"],
            "code_stub": {
                "python": "# Write your system design approach here",
                "javascript": "// Write your system design approach here",
                "java": "// Write your system design approach here",
                "cpp": "// Write your system design approach here"
            }
        },
        {
            "id": 3,
            "topic": "Data Structures",
            "title": "Reverse Linked List",
            "difficulty": "Easy",
            "question": "Given the head of a singly linked list, reverse the list, and return the reversed list.",
            "answer": "Iterate through the list, keeping track of previous, current, and next nodes. Change current.next to prev.",
            "concepts": ["linked-list", "pointers", "in-place"],
            "code_stub": {
                "python": "def reverse_list(head):\n    # Your code here\n    pass",
                "javascript": "function reverseList(head) {\n  // Your code here\n  return head;\n}",
                "java": "class Solution {\n    ListNode reverseList(ListNode head) {\n        // Your code here\n        return head;\n    }\n}",
                "cpp": "struct ListNode { int val; ListNode* next; ListNode(int x) : val(x), next(nullptr) {} };\n\nListNode* reverseList(ListNode* head) {\n    // Your code here\n    return head;\n}"
            }
        }
    ],
    "devops": [
        {
            "id": 201,
            "topic": "CI/CD",
            "title": "Design a CI Pipeline",
            "difficulty": "Medium",
            "question": "Describe a CI pipeline for a Node.js service that runs linting, tests, and builds artifacts.",
            "answer": "Use a CI runner to install deps, run lint/tests, build artifacts, cache dependencies, and fail on test errors.",
            "concepts": ["ci-cd", "testing", "automation"],
            "code_stub": {
                "python": "# Outline the pipeline steps here",
                "javascript": "// Outline the pipeline steps here",
                "java": "// Outline the pipeline steps here",
                "cpp": "// Outline the pipeline steps here"
            }
        },
        {
            "id": 202,
            "topic": "Cloud",
            "title": "Monitoring Stack",
            "difficulty": "Medium",
            "question": "Design a monitoring stack for microservices (metrics, logs, alerts).",
            "answer": "Metrics via Prometheus, dashboards with Grafana, logs with ELK/Opensearch, alerts via Alertmanager.",
            "concepts": ["observability", "monitoring", "logging"],
            "code_stub": {
                "python": "# Draft a monitoring architecture here",
                "javascript": "// Draft a monitoring architecture here",
                "java": "// Draft a monitoring architecture here",
                "cpp": "// Draft a monitoring architecture here"
            }
        },
        {
            "id": 203,
            "topic": "Infrastructure",
            "title": "Kubernetes Deployment",
            "difficulty": "Easy",
            "question": "Explain the core fields in a Kubernetes Deployment and how rolling updates work.",
            "answer": "Key fields: replicas, selector, template (labels, containers). Rolling updates replace pods gradually.",
            "concepts": ["kubernetes", "deployments", "infrastructure"],
            "code_stub": {
                "python": "# Describe the deployment fields here",
                "javascript": "// Describe the deployment fields here",
                "java": "// Describe the deployment fields here",
                "cpp": "// Describe the deployment fields here"
            }
        },
        {
            "id": 204,
            "topic": "Reliability",
            "title": "SLOs and Error Budgets",
            "difficulty": "Hard",
            "question": "Define SLOs and error budgets for a high-traffic API. What trade-offs do they drive?",
            "answer": "SLOs set reliability targets; error budgets allow controlled risk for releases and experiments.",
            "concepts": ["reliability", "slo", "incident-response"],
            "code_stub": {
                "python": "# Define SLOs and error budgets here",
                "javascript": "// Define SLOs and error budgets here",
                "java": "// Define SLOs and error budgets here",
                "cpp": "// Define SLOs and error budgets here"
            }
        }
    ],
    "data-science": [
        {
            "id": 301,
            "topic": "SQL",
            "title": "30-Day Retention",
            "difficulty": "Easy",
            "question": "Write a SQL query to compute 30-day retention for a mobile app.",
            "answer": "Join users with activity by cohort date, count users active within 30 days, divide by cohort size.",
            "concepts": ["sql", "retention", "analytics"],
            "code_stub": "# Write your SQL or pseudocode here"
        },
        {
            "id": 302,
            "topic": "Experimentation",
            "title": "A/B Test Design",
            "difficulty": "Medium",
            "question": "Design an A/B test for a new onboarding flow. Define metrics and guardrails.",
            "answer": "Primary: activation rate; guardrails: churn, latency. Randomize by user and analyze with significance testing.",
            "concepts": ["experimentation", "metrics", "statistics"],
            "code_stub": "# Write your experiment design here"
        },
        {
            "id": 303,
            "topic": "EDA",
            "title": "Exploratory Analysis Plan",
            "difficulty": "Medium",
            "question": "Outline an EDA plan for a churn dataset. What charts and checks do you run?",
            "answer": "Check missingness, distributions, correlations, target leakage; use histograms, box plots, and cohort charts.",
            "concepts": ["eda", "data-quality", "visualization"],
            "code_stub": "# Outline the EDA plan here"
        },
        {
            "id": 304,
            "topic": "Modeling",
            "title": "Feature Selection",
            "difficulty": "Hard",
            "question": "How would you select features for a churn model with hundreds of variables?",
            "answer": "Use domain knowledge, regularization (L1), tree-based importance, and cross-validated selection.",
            "concepts": ["feature-selection", "regularization", "modeling"],
            "code_stub": "# Describe your feature selection approach here"
        }
    ],
    "ai-ml": [
        {
            "id": 101,
            "topic": "Machine Learning",
            "title": "Bias vs Variance",
            "difficulty": "Medium",
            "question": "Explain the Bias-Variance tradeoff in machine learning.",
            "answer": "Bias is error due to overly simplistic assumptions (underfitting). Variance is error due to too much complexity (overfitting).",
            "concepts": ["bias-variance", "model-evaluation"],
            "code_stub": "# Write your explanation or pseudocode here"
        },
        {
            "id": 102,
            "topic": "Deep Learning",
            "title": "Vanishing Gradients",
            "difficulty": "Hard",
            "question": "What is the vanishing gradient problem and how do you fix it?",
            "answer": "Gradients become too small during backprop in deep networks. Fixes: ReLU, BatchNorm, Residual Connections.",
            "concepts": ["backpropagation", "optimization", "deep-learning"],
            "code_stub": "# Write your explanation or pseudocode here"
        },
        {
            "id": 103,
            "topic": "NLP",
            "title": "Tokenization Basics",
            "difficulty": "Easy",
            "question": "Compare word-level, subword, and character tokenization. When would you use each?",
            "answer": "Subword tokenization balances vocabulary size with coverage; word-level is simple but sparse; char-level handles OOV but is longer.",
            "concepts": ["tokenization", "nlp", "text-preprocessing"],
            "code_stub": "# Write your comparison here"
        }
    ]
}

# User bookmarks (Set of Question IDs)
bookmarks = set()

# Skill gap attempts (in-memory, per session)
skill_gap_attempts = []

# Interview simulation question pool
interview_questions = {
    "behavioral": [
        {
            "id": "bhv_001",
            "title": "Tell me about a time you disagreed with a teammate.",
            "question": "Describe the situation, your approach, and the outcome."
        },
        {
            "id": "bhv_002",
            "title": "Describe a project you led end-to-end.",
            "question": "What was the goal, how did you plan, and what would you improve?"
        },
        {
            "id": "bhv_003",
            "title": "Handling ambiguity",
            "question": "Tell me about a time you had unclear requirements. How did you proceed?"
        },
        {
            "id": "bhv_004",
            "title": "Dealing with failure",
            "question": "Share a failure and what you learned from it."
        }
    ]
}

# Multi-Track Roadmap Structure
roadmap = {
    "sde": [
        {
            "id": "algorithms",
            "title": "Algorithms & Data Structures",
            "steps": [
                {"id": "arrays", "name": "Arrays & Hashing", "description": "Core techniques: Sliding Window, Two Pointers."},
                {"id": "trees", "name": "Trees & Graphs", "description": "BFS, DFS, Union Find, and Topological Sort."},
                {"id": "dp", "name": "Dynamic Programming", "description": "Knapsack, LCS, and advanced recursion."},
            ]
        },
        {
            "id": "system_design",
            "title": "System Design",
            "steps": [
                {"id": "lld", "name": "Low Level Design", "description": "OOP Design Patterns, UML, and Schema Design."},
                {"id": "hld", "name": "High Level Design", "description": "Scalability, Load Balancing, and CAP Theorem."},
            ]
        }
    ],
    "ai_engineer": [
        {
            "id": "foundations",
            "title": "AI Foundations",
            "steps": [
                {"id": "math", "name": "Mathematics for AI", "description": "Linear Algebra, Calculus, and Probability."},
                {"id": "python_adv", "name": "Advanced Python", "description": "NumPy, Pandas, and vectorization techniques."},
            ]
        },
        {
            "id": "deep_learning",
            "title": "Deep Learning",
            "steps": [
                {"id": "nn", "name": "Neural Networks", "description": "Perceptrons, Backpropagation, and Activation Functions."},
                {"id": "transformers", "name": "Transformers & LLMs", "description": "Attention mechanisms, BERT, GPT, and fine-tuning."},
                {"id": "agents", "name": "AI Agents", "description": "Building autonomous agents using LangChain/AutoGPT."},
            ]
        }
    ],
    "devops": [
        {
            "id": "infra",
            "title": "Infrastructure as Code",
            "steps": [
                {"id": "linux", "name": "Linux & Shell", "description": "Bash scripting, permissions, and process management."},
                {"id": "docker", "name": "Containerization", "description": "Dockerfiles, Images, and Multi-stage builds."},
                {"id": "k8s", "name": "Kubernetes", "description": "Pods, Services, Deployments, and Helm Charts."},
            ]
        },
        {
            "id": "ci_cd",
            "title": "CI/CD & Cloud",
            "steps": [
                {"id": "pipelines", "name": "CI/CD Pipelines", "description": "GitHub Actions, Jenkins, and automated testing."},
                {"id": "aws", "name": "Cloud Providers (AWS)", "description": "EC2, S3, Lambda, and VPC networking."},
            ]
        }
    ],
    "ml_engineer": [
        {
            "id": "math_stats",
            "title": "Math & Statistics",
            "steps": [
                {"id": "linear", "name": "Linear Algebra", "description": "Vectors, matrices, eigenvalues, and SVD."},
                {"id": "prob", "name": "Probability & Stats", "description": "Distributions, Bayes, hypothesis testing."},
            ]
        },
        {
            "id": "ml_core",
            "title": "Core Machine Learning",
            "steps": [
                {"id": "sup", "name": "Supervised Learning", "description": "Regression, classification, metrics."},
                {"id": "unsup", "name": "Unsupervised Learning", "description": "Clustering, PCA, dimensionality reduction."},
                {"id": "features", "name": "Feature Engineering", "description": "Preprocessing, encoding, scaling."},
            ]
        },
        {
            "id": "ml_ops",
            "title": "MLOps",
            "steps": [
                {"id": "pipelines", "name": "Pipelines", "description": "Training/inference pipelines and orchestration."},
                {"id": "deploy", "name": "Deployment", "description": "Model serving, monitoring, drift detection."},
            ]
        }
    ],
    "data_scientist": [
        {
            "id": "analysis",
            "title": "Data Analysis",
            "steps": [
                {"id": "sql", "name": "SQL", "description": "Joins, window functions, and optimization."},
                {"id": "eda", "name": "EDA", "description": "Exploratory analysis and visualization."},
            ]
        },
        {
            "id": "modeling",
            "title": "Modeling",
            "steps": [
                {"id": "basics", "name": "Baseline Models", "description": "Linear/Logistic regression and evaluation."},
                {"id": "exp", "name": "Experimentation", "description": "A/B testing and causal inference basics."},
            ]
        },
        {
            "id": "storytelling",
            "title": "Storytelling",
            "steps": [
                {"id": "dash", "name": "Dashboards", "description": "BI tools, KPI design, and reporting."},
                {"id": "comm", "name": "Communication", "description": "Insights, narratives, and stakeholder alignment."},
            ]
        }
    ]
}

# User activity logs for progress tracking
user_activity = [
    {"date": "2024-05-01", "type": "interview", "score": 72, "persona": "technical"},
    {"date": "2024-05-03", "type": "interview", "score": 78, "persona": "friendly"},
    {"date": "2024-05-04", "type": "practice", "count": 5},
    {"date": "2024-05-05", "type": "interview", "score": 85, "persona": "tough"},
]
