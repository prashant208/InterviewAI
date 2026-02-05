import { useState, useEffect } from 'react';
import Layout from './components/Layout';
import Card from './components/Card';
import QuestionViewer from './components/QuestionViewer';
import Roadmap from './components/Roadmap';
import ArticlesHub from './components/ArticlesHub';
import InterviewMode from './components/InterviewMode';
import { categories, questions as localQuestions } from './data/questions';
import { fetchSDEQuestions, fetchBookmarks, toggleBookmark, fetchRoadmap, fetchQuestionsByCategory, fetchSkillGapAnalysis, resetSkillGap } from './api';
import RoadmapList from './components/RoadmapList';

import { motion, AnimatePresence } from 'framer-motion';
import Dashboard from './components/Dashboard';

const pageVariants = {
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -10 }
};


function App() {
  const getInitialTheme = () => {
    if (typeof window === 'undefined') {
      return 'dark';
    }
    const stored = window.localStorage.getItem('theme');
    if (stored === 'light' || stored === 'dark') {
      return stored;
    }
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  };

  const [theme, setTheme] = useState(getInitialTheme);
  const [currentView, setCurrentView] = useState('home'); // 'home' | 'dashboard'
  const [currentCategory, setCurrentCategory] = useState(null);
  const [currentQuestion, setCurrentQuestion] = useState(null);
  const [sdeQuestions, setSdeQuestions] = useState([]);
  const [bookmarks, setBookmarks] = useState([]); // Array of question IDs
  const [isDataLoading, setIsDataLoading] = useState(false);
  const [error, setError] = useState(null);
  const [roadmapRoleId, setRoadmapRoleId] = useState(null);
  const [roadmapData, setRoadmapData] = useState([]);
  const [roadmapLoading, setRoadmapLoading] = useState(false);
  const [roadmapError, setRoadmapError] = useState(null);
  const [questionFilter, setQuestionFilter] = useState(null);
  const [categoryQuestions, setCategoryQuestions] = useState({});
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [page, setPage] = useState(1);
  const pageSize = 6;
  const [weakConcepts, setWeakConcepts] = useState([]);
  const [misconceptions, setMisconceptions] = useState([]);

  const roadmapTracks = [
    {
      id: 'sde',
      title: 'Software Development Engineering',
      description: 'Algorithms, system design, and core CS foundations.',
      icon: '💻',
      tags: ['Algorithms', 'System Design', 'DSA'],
      accentColor: '#10B981'
    },
    {
      id: 'ai_engineer',
      title: 'AI Engineer',
      description: 'Deep learning, transformers, and AI agent stacks.',
      icon: '🤖',
      tags: ['Deep Learning', 'LLMs', 'Agents'],
      accentColor: '#60A5FA'
    },
    {
      id: 'ml_engineer',
      title: 'ML Engineer',
      description: 'Modeling, feature engineering, and MLOps.',
      icon: '🧠',
      tags: ['ML', 'MLOps', 'Pipelines'],
      accentColor: '#F59E0B'
    },
    {
      id: 'devops',
      title: 'DevOps Engineer',
      description: 'Infrastructure, CI/CD, and cloud operations.',
      icon: '🛠️',
      tags: ['Docker', 'Kubernetes', 'CI/CD'],
      accentColor: '#A78BFA'
    },
    {
      id: 'data_scientist',
      title: 'Data Scientist',
      description: 'Analysis, experimentation, and storytelling.',
      icon: '📊',
      tags: ['SQL', 'EDA', 'Experiments'],
      accentColor: '#F472B6'
    }
  ];

  // Initial Load
  useEffect(() => {
    fetchBookmarks().then(setBookmarks).catch(console.error);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    window.localStorage.setItem('theme', theme);
  }, [theme]);

  useEffect(() => {
    if (currentCategory === 'sde' && sdeQuestions.length === 0) {
      const loadData = async () => {
        setIsDataLoading(true);
        setError(null);
        try {
          const data = await fetchSDEQuestions();
          setSdeQuestions(data);
        } catch (err) {
          console.error(err);
          setError('Failed to load questions from server. Make sure backend is running.');
        } finally {
          setIsDataLoading(false);
        }
      };
      loadData();
    }
  }, [currentCategory, sdeQuestions.length]);

  const refreshSkillGap = async () => {
    try {
      const data = await fetchSkillGapAnalysis();
      setWeakConcepts(data.weak_concepts || []);
      setMisconceptions(data.misconceptions || []);
    } catch (err) {
      console.error('Failed to fetch skill gap analysis', err);
    }
  };

  useEffect(() => {
    refreshSkillGap();
  }, []);

  useEffect(() => {
    if (!currentCategory || currentCategory === 'sde') {
      return;
    }
    if (categoryQuestions[currentCategory]) {
      return;
    }
    const loadCategory = async () => {
      setIsDataLoading(true);
      setError(null);
      try {
        const data = await fetchQuestionsByCategory(currentCategory);
        setCategoryQuestions(prev => ({ ...prev, [currentCategory]: data }));
      } catch (err) {
        console.error(err);
        setError('Failed to load questions from server. Make sure backend is running.');
      } finally {
        setIsDataLoading(false);
      }
    };
    loadCategory();
  }, [currentCategory, categoryQuestions]);

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setDebouncedSearch(searchTerm.trim());
    }, 300);
    return () => clearTimeout(timeoutId);
  }, [searchTerm]);

  useEffect(() => {
    setPage(1);
  }, [currentCategory, questionFilter, debouncedSearch]);

  const handleToggleBookmark = async (id) => {
    // Optimistic Update
    const isCurrentlyBookmarked = bookmarks.includes(id);
    setBookmarks(prev => isCurrentlyBookmarked ? prev.filter(b => b !== id) : [...prev, id]);

    try {
      await toggleBookmark(id);
    } catch (err) {
      console.error("Failed to toggle bookmark", err);
      // Revert on error
      setBookmarks(prev => isCurrentlyBookmarked ? [...prev, id] : prev.filter(b => b !== id));
    }
  };

  const handleNavigate = (view) => {
    setCurrentView(view);
    if (view === 'dashboard' || view === 'roadmap' || view === 'articles' || view === 'interview') {
      setCurrentCategory(null);
      setCurrentQuestion(null);
    }
    if (view !== 'roadmap') {
      setRoadmapRoleId(null);
      setRoadmapData([]);
      setRoadmapError(null);
    }
    if (view !== 'home') {
      setQuestionFilter(null);
      setSearchTerm('');
    }
  };

  const handleCategorySelect = (categoryId) => {
    setCurrentCategory(categoryId);
    setCurrentQuestion(null);
    setQuestionFilter(null);
    setSearchTerm('');
    setPage(1);
    setCurrentView('home');
  };

  const handleQuestionSelect = (question) => {
    setCurrentQuestion(question);
  };

  const handleToggleTheme = () => {
    setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleBackToHome = () => {
    setCurrentCategory(null);
    setCurrentQuestion(null);
    setQuestionFilter(null);
    setSearchTerm('');
    setPage(1);
  };

  const handleBackToList = () => {
    setCurrentQuestion(null);
  };

  // Determine which questions to show
  const getQuestionsList = () => {
    if (currentCategory === 'sde') {
      return sdeQuestions.length > 0 ? sdeQuestions : [];
    }
    if (currentCategory && categoryQuestions[currentCategory]) {
      return categoryQuestions[currentCategory];
    }
    return localQuestions[currentCategory] || [];
  };

  const displayQuestions = getQuestionsList().filter((q) => {
    if (!questionFilter) return true;
    const needle = questionFilter.toLowerCase();
    return (
      q.topic?.toLowerCase().includes(needle) ||
      q.title?.toLowerCase().includes(needle) ||
      q.question?.toLowerCase().includes(needle)
    );
  }).filter((q) => {
    if (!debouncedSearch) return true;
    const needle = debouncedSearch.toLowerCase();
    return (
      q.topic?.toLowerCase().includes(needle) ||
      q.title?.toLowerCase().includes(needle) ||
      q.question?.toLowerCase().includes(needle)
    );
  });

  const totalPages = Math.max(1, Math.ceil(displayQuestions.length / pageSize));
  const pagedQuestions = displayQuestions.slice((page - 1) * pageSize, page * pageSize);

  return (
    <Layout
      currentView={currentView}
      onNavigate={handleNavigate}
      theme={theme}
      onToggleTheme={handleToggleTheme}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={currentView + (currentCategory || '') + (currentQuestion?.id || '') + (roadmapRoleId || '')}
          variants={pageVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          transition={{ duration: 0.3, ease: "easeInOut" }}
        >
          {/* View: Dashboard */}
          {currentView === 'dashboard' && (
            <Dashboard
              weakConcepts={weakConcepts}
              misconceptions={misconceptions}
              onResetSkillGap={async () => {
                try {
                  await resetSkillGap();
                  setWeakConcepts([]);
                  setMisconceptions([]);
                } catch (err) {
                  console.error('Failed to reset skill gap', err);
                }
              }}
            />
          )}

          {/* View: Interview */}
          {currentView === 'interview' && <InterviewMode />}

          {/* View: Articles */}
          {currentView === 'articles' && <ArticlesHub />}

          {/* View: Roadmap */}
          {currentView === 'roadmap' && (
            <div>
              {!roadmapRoleId && (
                <RoadmapList
                  tracks={roadmapTracks}
                  onSelect={async (roleId) => {
                    setRoadmapRoleId(roleId);
                    setRoadmapLoading(true);
                    setRoadmapError(null);
                    try {
                      const data = await fetchRoadmap(roleId);
                      setRoadmapData(data);
                    } catch (err) {
                      console.error(err);
                      setRoadmapError('Failed to load roadmap. Make sure backend is running.');
                    } finally {
                      setRoadmapLoading(false);
                    }
                  }}
                />
              )}

              {roadmapRoleId && (
                <div>
                  <button
                    onClick={() => {
                      setRoadmapRoleId(null);
                      setRoadmapData([]);
                      setRoadmapError(null);
                    }}
                    style={{
                      background: 'transparent',
                      border: '1px solid var(--color-border)',
                      color: 'var(--color-text-secondary)',
                      padding: '0.4rem 0.8rem',
                      borderRadius: '8px',
                      marginBottom: '1rem'
                    }}
                  >
                    ← Back to Roadmaps
                  </button>

                  {roadmapLoading && <div style={{ padding: '1rem', color: 'var(--color-text-secondary)' }}>Loading roadmap...</div>}
                  {roadmapError && (
                    <div
                      style={{
                        padding: '1rem',
                        background: 'var(--color-error-soft)',
                        border: '1px solid var(--color-error)',
                        borderRadius: '8px',
                        color: 'var(--color-error)',
                        marginBottom: '1.5rem'
                      }}
                    >
                      {roadmapError}
                    </div>
                  )}
                  {!roadmapLoading && !roadmapError && (
                    <Roadmap
                      key={roadmapRoleId}
                      title={roadmapTracks.find((track) => track.id === roadmapRoleId)?.title || 'Roadmap'}
                      icon={roadmapTracks.find((track) => track.id === roadmapRoleId)?.icon}
                      accentColor={roadmapTracks.find((track) => track.id === roadmapRoleId)?.accentColor}
                      data={roadmapData}
                      priorityConcepts={weakConcepts}
                      onPathSelect={(stepName) => {
                        const roleToCategory = {
                          sde: 'sde',
                          ai_engineer: 'ai-ml',
                          ml_engineer: 'ai-ml',
                          data_scientist: 'data-science',
                          devops: 'devops'
                        };
                        console.log("Filtering by", stepName);
                        setCurrentView('home');
                        setCurrentCategory(roleToCategory[roadmapRoleId] || 'sde');
                        setCurrentQuestion(null);
                        setQuestionFilter(stepName);
                        // Ideally we would set a filter state here to show only specific questions
                      }}
                    />
                  )}
                </div>
              )}
            </div>
          )}

          {/* View: Landing Page (Category Selection) */}
          {currentView === 'home' && !currentCategory && !currentQuestion && (
            <div style={{ textAlign: 'center', padding: 'var(--spacing-xl) 0' }}>
              <h1 className="text-gradient" style={{ fontSize: '3.5rem', fontWeight: 800, marginBottom: '1rem', letterSpacing: '-0.05em' }}>
                Choose Your Path
              </h1>
              <p style={{ color: 'var(--color-text-secondary)', marginBottom: '4rem', fontSize: '1.25rem', maxWidth: '600px', margin: '0 auto 4rem' }}>
                Master your next career move with domain-specific interview tracks and AI-powered simulation.
              </p>

              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
                gap: '2.5rem',
                maxWidth: '1000px',
                margin: '0 auto'
              }}>
                {categories.map((cat) => (
                  <Card
                    key={cat.id}
                    title={cat.title}
                    description={cat.description}
                    icon={cat.icon}
                    onClick={() => handleCategorySelect(cat.id)}
                  />
                ))}
              </div>
            </div>
          )}


          {/* View: Question List */}
          {currentView === 'home' && currentCategory && !currentQuestion && (
            <div>

              <div style={{ display: 'flex', alignItems: 'center', marginBottom: '2rem', gap: '1rem' }}>
                <span
                  onClick={handleBackToHome}
                  style={{ cursor: 'pointer', color: 'var(--color-text-secondary)' }}
                >
                  Categories
                </span>
                <span style={{ color: 'var(--color-border)' }}>/</span>
                <span style={{ fontWeight: 600 }}>
                  {categories.find(c => c.id === currentCategory)?.title}
                </span>
                <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(event) => setSearchTerm(event.target.value)}
                    placeholder="Search questions..."
                    style={{
                      background: 'var(--color-input-bg)',
                      border: '1px solid var(--color-border)',
                      color: 'var(--color-text-primary)',
                      padding: '0.35rem 0.6rem',
                      borderRadius: '8px',
                      minWidth: '180px'
                    }}
                  />
                  {questionFilter && (
                    <span
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        background: 'var(--color-success-soft)',
                        border: '1px solid var(--color-success)',
                        color: 'var(--color-success)',
                        padding: '0.25rem 0.6rem',
                        borderRadius: '999px',
                        fontSize: '0.75rem'
                      }}
                    >
                      Filter: {questionFilter}
                      <button
                        onClick={() => setQuestionFilter(null)}
                        style={{
                          background: 'transparent',
                          border: 'none',
                          color: 'var(--color-success)',
                          cursor: 'pointer',
                          fontSize: '0.85rem'
                        }}
                        title="Clear filter"
                      >
                        ×
                      </button>
                    </span>
                  )}
                </div>
              </div>

              {isDataLoading && <div style={{ color: 'var(--color-text-secondary)', textAlign: 'center', padding: '2rem' }}>Loading questions from server...</div>}

              {error && (
                <div style={{
                  padding: '1rem',
                  background: 'var(--color-error-soft)',
                  border: '1px solid var(--color-error)',
                  borderRadius: '8px',
                  color: 'var(--color-error)',
                  marginBottom: '2rem'
                }}>
                  {error}
                  <div style={{ marginTop: '0.5rem', fontSize: '0.875rem' }}>
                    Is the Python backend running? Try: <code>uvicorn backend.main:app --reload</code>
                  </div>
                </div>
              )}

              {!isDataLoading && !error && (
                <>
                  {displayQuestions.length === 0 && (
                    <div style={{ color: 'var(--color-text-secondary)', padding: '1rem 0' }}>
                      No questions match this filter.
                      <button
                        onClick={() => {
                          setCurrentView('roadmap');
                          setCurrentCategory(null);
                          setQuestionFilter(null);
                          setSearchTerm('');
                          setPage(1);
                        }}
                        style={{
                          marginLeft: '0.75rem',
                          background: 'transparent',
                          border: '1px solid var(--color-border)',
                          color: 'var(--color-text-secondary)',
                          padding: '0.35rem 0.7rem',
                          borderRadius: '8px',
                          cursor: 'pointer'
                        }}
                      >
                        Back to Roadmap
                      </button>
                    </div>
                  )}
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
                    {pagedQuestions.map((q) => (
                      <Card
                        key={q.id}
                        title={q.title}
                        description={q.question.substring(0, 60) + '...'}
                        onClick={() => handleQuestionSelect(q)}
                        onBookmark={() => handleToggleBookmark(q.id)}
                        isBookmarked={bookmarks.includes(q.id)}
                        className="question-card"
                      >
                        <div style={{ marginTop: 'auto', paddingTop: '1rem', display: 'flex', gap: '0.5rem' }}>
                          <span style={{
                            fontSize: '0.75rem',
                            padding: '0.25rem 0.5rem',
                            background: 'var(--color-pill-bg)',
                            borderRadius: '4px',
                            color: q.difficulty === 'Easy' ? 'var(--color-success)' : q.difficulty === 'Medium' ? 'var(--color-warning)' : 'var(--color-error)'
                          }}>
                            {q.difficulty}
                          </span>
                          <span style={{ fontSize: '0.75rem', padding: '0.25rem 0.5rem', background: 'var(--color-pill-bg)', borderRadius: '4px' }}>
                            {q.topic}
                          </span>
                        </div>
                      </Card>
                    ))}
                  </div>
                  {displayQuestions.length > 0 && (
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '1.5rem' }}>
                      <div style={{ color: 'var(--color-text-secondary)', fontSize: '0.85rem' }}>
                        Showing {(page - 1) * pageSize + 1}-{Math.min(page * pageSize, displayQuestions.length)} of {displayQuestions.length}
                      </div>
                      {totalPages > 1 && (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                          <button
                            onClick={() => setPage((prev) => Math.max(1, prev - 1))}
                            disabled={page === 1}
                            style={{
                              background: 'transparent',
                              border: '1px solid var(--color-border)',
                              color: 'var(--color-text-secondary)',
                              padding: '0.35rem 0.7rem',
                              borderRadius: '8px',
                              cursor: page === 1 ? 'not-allowed' : 'pointer',
                              opacity: page === 1 ? 0.5 : 1
                            }}
                          >
                            Prev
                          </button>
                          <span style={{ color: 'var(--color-text-secondary)', fontSize: '0.85rem' }}>
                            Page {page} of {totalPages}
                          </span>
                          <button
                            onClick={() => setPage((prev) => Math.min(totalPages, prev + 1))}
                            disabled={page === totalPages}
                            style={{
                              background: 'transparent',
                              border: '1px solid var(--color-border)',
                              color: 'var(--color-text-secondary)',
                              padding: '0.35rem 0.7rem',
                              borderRadius: '8px',
                              cursor: page === totalPages ? 'not-allowed' : 'pointer',
                              opacity: page === totalPages ? 0.5 : 1
                            }}
                          >
                            Next
                          </button>
                        </div>
                      )}
                    </div>
                  )}
                </>
              )}

              <div style={{ marginTop: '2rem' }}>
                <button
                  onClick={handleBackToHome}
                  style={{
                    background: 'transparent',
                    border: '1px solid var(--color-border)',
                    color: 'var(--color-text-secondary)',
                    padding: '0.5rem 1rem',
                    borderRadius: '8px'
                  }}
                >
                  ← Back to Categories
                </button>
              </div>
            </div>
          )}

          {/* View: Question Viewer */}
          {currentView === 'home' && currentQuestion && (
            <QuestionViewer
              question={currentQuestion}
              onBack={handleBackToList}
              allowedLanguages={currentCategory === 'ai-ml' ? ['python'] : undefined}
              onSkillGapUpdated={refreshSkillGap}
              theme={theme}
            />
          )}
        </motion.div>
      </AnimatePresence>
    </Layout>
  );
}

export default App;
