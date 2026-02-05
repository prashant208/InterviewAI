import React, { useMemo, useState, useEffect, useRef } from 'react';
import Editor from '@monaco-editor/react';
import Button from './Button';
import { runCode } from '../api';

const LanguageDropdown = ({ languages, currentLanguage, onSelect }) => {
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef(null);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const currentLang = languages.find(l => l.id === currentLanguage);

    return (
        <div style={{ position: 'relative' }} ref={dropdownRef}>
            <button
                onClick={() => setIsOpen(!isOpen)}
                style={{
                    background: 'var(--color-dropdown-bg)',
                    border: '1px solid var(--color-border)',
                    borderRadius: '6px',
                    color: 'var(--color-text-primary)',
                    padding: '0.4rem 0.8rem',
                    fontSize: '0.9rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    cursor: 'pointer',
                    minWidth: '140px',
                    justifyContent: 'space-between',
                    transition: 'all 0.2s ease'
                }}
                onMouseEnter={(e) => {
                    e.currentTarget.style.background = 'var(--color-dropdown-hover)';
                    e.currentTarget.style.borderColor = 'var(--color-text-secondary)';
                }}
                onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'var(--color-dropdown-bg)';
                    e.currentTarget.style.borderColor = 'var(--color-border)';
                }}
            >
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    {/* Simple Icon based on lang */}
                    <span style={{ opacity: 0.7 }}>
                        {currentLang.id === 'python' ? '🐍' :
                            currentLang.id === 'javascript' ? '📜' :
                                currentLang.id === 'java' ? '☕' : '⚙️'}
                    </span>
                    {currentLang?.label}
                </span>
                <span style={{ fontSize: '0.7rem', opacity: 0.5 }}>▼</span>
            </button>

            {isOpen && (
                <div style={{
                    position: 'absolute',
                    top: '110%',
                    left: 0,
                    background: 'var(--color-editor-panel)',
                    border: '1px solid var(--color-border)',
                    borderRadius: '6px',
                    padding: '4px',
                    zIndex: 50,
                    minWidth: '100%',
                    boxShadow: '0 4px 20px rgba(0,0,0,0.5)'
                }}>
                    {languages.map(lang => (
                        <div
                            key={lang.id}
                            onClick={() => {
                                onSelect(lang.id);
                                setIsOpen(false);
                            }}
                            style={{
                                padding: '0.5rem 0.8rem',
                                fontSize: '0.9rem',
                                color: lang.id === currentLanguage ? 'var(--color-text-primary)' : 'var(--color-text-secondary)',
                                background: lang.id === currentLanguage ? 'var(--color-editor-panel-active)' : 'transparent',
                                borderRadius: '4px',
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.5rem'
                            }}
                            onMouseEnter={(e) => {
                                if (lang.id !== currentLanguage) e.currentTarget.style.background = 'var(--color-editor-panel-hover)';
                            }}
                            onMouseLeave={(e) => {
                                if (lang.id !== currentLanguage) e.currentTarget.style.background = 'transparent';
                            }}
                        >
                            <span style={{ opacity: 0.7, width: '20px' }}>
                                {lang.id === 'python' ? '🐍' :
                                    lang.id === 'javascript' ? 'JS' :
                                        lang.id === 'java' ? '☕' : 'C++'}
                            </span>
                            {lang.label}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

const CodeEditor = ({ initialCode, questionId, allowedLanguages, onCodeChange, theme = 'dark' }) => {
    const allLanguages = [
        { id: 'python', label: 'Python', filename: 'main.py' },
        { id: 'javascript', label: 'JavaScript', filename: 'main.js' },
        { id: 'java', label: 'Java', filename: 'Main.java' },
        { id: 'cpp', label: 'C++', filename: 'main.cpp' },
    ];

    // Memoize filtered languages
    const languages = useMemo(() => {
        if (!allowedLanguages || allowedLanguages.length === 0) {
            return allLanguages;
        }
        return allLanguages.filter((lang) => allowedLanguages.includes(lang.id));
    }, [allowedLanguages]);

    // Default Stubs
    const defaultStubs = {
        python: '# Write your code here\n\ndef solution():\n    print("Hello from Python!")',
        javascript: '// Write your code here\n\nconsole.log("Hello from JavaScript!");',
        java: '// Write your code here\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println("Hello from Java!");\n    }\n}',
        cpp: '// Write your code here\n\n#include <iostream>\n\nint main() {\n    std::cout << "Hello from C++!" << std::endl;\n    return 0;\n}',
    };

    const getInitialCodeForLanguage = (languageId) => {
        if (initialCode && typeof initialCode === 'object') {
            return initialCode[languageId] || defaultStubs[languageId];
        }
        if (languageId === 'python' && typeof initialCode === 'string') {
            return initialCode;
        }
        return defaultStubs[languageId];
    };

    const [language, setLanguage] = useState('python');
    const [codeByLanguage, setCodeByLanguage] = useState(() => {
        const next = {};
        allLanguages.forEach((lang) => {
            next[lang.id] = getInitialCodeForLanguage(lang.id);
        });
        return next;
    });

    const [output, setOutput] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);

    const handleRun = async () => {
        // Mock check for support - strictly speaking the backend handles checking too,
        // but nice to give immediate feedback if we know for sure.
        if (language !== 'python') {
            setError('Execution is currently supported for Python only.');
            setOutput(null);
            // Optionally, we could allow sending it and let backend fail, but this is faster.
            return;
        }

        setIsLoading(true);
        setError(null);
        setOutput(null);
        try {
            const result = await runCode(codeByLanguage[language], questionId, language);
            if (result.status === 'error') {
                setError(result.output);
            } else {
                setOutput(result.output);
            }
        } catch (err) {
            setError(err.message || 'Failed to execute code');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div style={{
            marginTop: 'var(--spacing-lg)',
            border: '1px solid var(--color-border)',
            borderRadius: 'var(--radius-md)',
            overflow: 'hidden',
            background: 'var(--color-editor-bg)',
            boxShadow: '0 10px 30px rgba(0,0,0,0.3)',
        }}>
            {/* Header / Toolbar */}
            <div style={{
                padding: '0.6rem 1rem',
                background: 'var(--color-editor-panel)',
                borderBottom: '1px solid var(--color-editor-border)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
            }}>
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                    {/* Language Selector */}
                    {languages.length > 1 ? (
                        <LanguageDropdown
                            languages={languages}
                            currentLanguage={language}
                            onSelect={(lang) => {
                                setLanguage(lang);
                                setError(null);
                                setOutput(null);
                            }}
                        />
                    ) : (
                        <span style={{
                            fontSize: '0.9rem',
                            color: 'var(--color-text-secondary)',
                            fontFamily: 'monospace',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem'
                        }}>
                            <span style={{ opacity: 0.7 }}>🐍</span>
                            {languages[0]?.filename}
                        </span>
                    )}
                </div>

                <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                    {/* Status indicator could go here */}
                    <Button
                        onClick={handleRun}
                        disabled={isLoading}
                        style={{
                            padding: '0.35rem 1rem',
                            fontSize: '0.85rem',
                            background: '#238636', // GitHub Green
                            color: 'white',
                            borderRadius: '6px',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem',
                            opacity: isLoading ? 0.7 : 1
                        }}
                    >
                        {isLoading ? (
                            <>
                                <span className="spinner" style={{
                                    width: '12px', height: '12px',
                                    border: '2px solid rgba(255,255,255,0.3)',
                                    borderTopColor: 'white',
                                    borderRadius: '50%',
                                    display: 'inline-block',
                                    animation: 'spin 1s linear infinite'
                                }}></span>
                                Running...
                            </>
                        ) : (
                            <>
                                <span>▶</span> Run
                            </>
                        )}
                    </Button>
                </div>
            </div>

            {/* Editor Area */}
            <div style={{ position: 'relative' }}>
                <Editor
                    height="450px"
                    language={language}
                    value={codeByLanguage[language]}
                    theme={theme === 'light' ? 'vs' : 'vs-dark'}
                    onChange={(value) => {
                        onCodeChange?.(value ?? '');
                        setCodeByLanguage((prev) => ({
                            ...prev,
                            [language]: value ?? '',
                        }));
                    }}
                    options={{
                        minimap: { enabled: false },
                        fontSize: 14,
                        fontFamily: "'Fira Code', 'Consolas', 'Monaco', monospace",
                        fontLigatures: true,
                        scrollBeyondLastLine: false,
                        padding: { top: 16, bottom: 16 },
                        lineNumbers: 'on',
                        renderLineHighlight: 'line',
                        smoothScrolling: true,
                    }}
                />
            </div>

            {/* Terminal / Output Area */}
            <div style={{
                borderTop: '1px solid var(--color-editor-border)',
                background: 'var(--color-editor-bg)',
                display: 'flex',
                flexDirection: 'column'
            }}>
                <div style={{
                    padding: '0.5rem 1rem',
                    background: 'var(--color-editor-panel)',
                    borderBottom: '1px solid var(--color-editor-border)',
                    fontSize: '0.75rem',
                    textTransform: 'uppercase',
                    color: 'var(--color-editor-text-muted)',
                    fontWeight: 600,
                    letterSpacing: '0.05em',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem'
                }}>
                    <span>📺</span> Terminal Output
                </div>

                <div style={{
                    padding: '1rem',
                    fontFamily: "'Fira Code', 'Consolas', 'Monaco', monospace",
                    fontSize: '0.9rem',
                    minHeight: '120px',
                    maxHeight: '300px',
                    overflowY: 'auto',
                    background: 'var(--color-editor-bg)',
                    color: 'var(--color-editor-text)'
                }}>
                    {isLoading && (
                        <div style={{ color: 'var(--color-editor-text-muted)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <span>Compiling and executing...</span>
                        </div>
                    )}

                    {error && (
                        <div style={{ color: 'var(--color-error)', whiteSpace: 'pre-wrap' }}>
                            <div style={{ marginBottom: '0.5rem', fontWeight: 'bold' }}>❌ Execution Error:</div>
                            {error}
                        </div>
                    )}

                    {output && (
                        <div>
                            <div style={{ color: 'var(--color-success)', marginBottom: '0.5rem', fontSize: '0.8rem' }}>✔ Execution Successful</div>
                            <pre style={{ margin: 0, whiteSpace: 'pre-wrap', color: 'var(--color-editor-text)' }}>{output}</pre>
                        </div>
                    )}

                    {!isLoading && !error && !output && (
                        <div style={{ color: 'var(--color-text-secondary)', fontStyle: 'italic' }}>
                            // Run code to see output here...
                        </div>
                    )}
                </div>
            </div>

            {/* Add global style for keyframes if needed - but we usually rely on external CSS. 
                I'll allow the spinner to be static or assume the animation is in index.css 
                Wait, I can inject a style tag if I really want specific animations for this component 
                or just hope text is enough. I added inline animation style to the spinner above.
            */}
            <style>{`
                @keyframes spin {
                    to { transform: rotate(360deg); }
                }
            `}</style>
        </div>
    );
};

export default CodeEditor;
