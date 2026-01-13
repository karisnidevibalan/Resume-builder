import React, { useState } from 'react';
import { useResume } from '../store/ResumeContext';
import { MagnifyingGlass, Warning, ArrowLeft, CheckCircle } from 'phosphor-react';

const JobScan = ({ onBack }) => {
    const { state } = useResume();
    const [jobDescription, setJobDescription] = useState('');
    const [scanResult, setScanResult] = useState(null);
    const [isScanning, setIsScanning] = useState(false);

    const handleScan = () => {
        setIsScanning(true);
        // Simulate processing time for "Premium" feel
        setTimeout(() => {
            if (!jobDescription.trim()) {
                setIsScanning(false);
                return;
            }

            // Simple Keyword Matching Logic
            // 1. Extract potential keywords from Job Description (naive split by space/punctuation)
            const words = jobDescription.toLowerCase()
                .replace(/[^\w\s]/g, "")
                .split(/\s+/)
                .filter(w => w.length > 3); // Ignore short words

            // Remove duplicates
            const uniqueKeywords = [...new Set(words)];

            // 2. Check overlap with Resume
            // Combine all resume text
            const resumeText = JSON.stringify(state).toLowerCase();

            const found = [];
            const missing = [];

            uniqueKeywords.forEach(keyword => {
                if (resumeText.includes(keyword)) {
                    found.push(keyword);
                } else {
                    missing.push(keyword);
                }
            });

            const score = Math.round((found.length / uniqueKeywords.length) * 100);

            setScanResult({
                score,
                found,
                missing: missing.slice(0, 10) // Show top 10 missing
            });
            setIsScanning(false);
        }, 1500);
    };

    return (
        <div className="job-scan-container" style={{ maxWidth: '800px', margin: '0 auto' }}>
            <button onClick={onBack} className="btn btn-ghost" style={{ marginBottom: 'var(--space-4)' }}>
                <ArrowLeft size={20} /> Back to Editor
            </button>

            <div className="glass-panel text-center" style={{ marginBottom: 'var(--space-6)', padding: 'var(--space-6)' }}>
                <h2 className="text-gradient" style={{ marginBottom: 'var(--space-3)', fontSize: 'var(--text-3xl)' }}>ATS Job Scanner</h2>
                <p style={{ color: 'hsl(var(--color-text-secondary))', marginBottom: 'var(--space-6)' }}>
                    Paste a job description below to analyze how well your resume matches the requirements.
                </p>

                <textarea
                    rows={8}
                    placeholder="Paste Job Description here..."
                    value={jobDescription}
                    onChange={(e) => setJobDescription(e.target.value)}
                    style={{
                        marginBottom: 'var(--space-4)',
                        fontFamily: 'monospace',
                        fontSize: '0.9rem',
                        resize: 'vertical'
                    }}
                />

                <button
                    className="btn btn-primary"
                    onClick={handleScan}
                    disabled={isScanning || !jobDescription}
                    style={{ width: '100%', justifyContent: 'center', padding: '1rem' }}
                >
                    {isScanning ? 'Analyzing...' : <><MagnifyingGlass size={24} weight="bold" /> Scan Resume</>}
                </button>
            </div>

            {scanResult && (
                <div className="scan-results grid-cols-2">
                    <div className="glass-panel" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 'var(--space-6)' }}>
                        <div style={{
                            width: '140px',
                            height: '140px',
                            borderRadius: '50%',
                            background: `conic-gradient(${scanResult.score > 70 ? 'hsl(var(--color-success))' : 'hsl(var(--color-error))'} ${scanResult.score}%, rgba(255,255,255,0.1) 0)`,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            marginBottom: 'var(--space-4)',
                            boxShadow: '0 0 30px rgba(0,0,0,0.5)'
                        }}>
                            <div style={{
                                width: '120px',
                                height: '120px',
                                borderRadius: '50%',
                                background: 'hsl(var(--color-surface))',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: '2.5rem',
                                fontWeight: '800'
                            }}>
                                {scanResult.score}%
                            </div>
                        </div>
                        <h3 style={{ fontSize: 'var(--text-xl)' }}>Match Score</h3>
                    </div>

                    <div className="glass-panel" style={{ padding: 'var(--space-6)' }}>
                        <h3 style={{ marginBottom: 'var(--space-4)', display: 'flex', alignItems: 'center', gap: '8px', fontSize: 'var(--text-lg)' }}>
                            <Warning size={24} color="hsl(var(--color-warning))" weight="fill" /> Missing Keywords
                        </h3>
                        <div className="flex" style={{ flexWrap: 'wrap', gap: '8px' }}>
                            {scanResult.missing.length > 0 ? (
                                scanResult.missing.map(kw => (
                                    <span key={kw} style={{
                                        background: 'rgba(255, 99, 71, 0.1)',
                                        color: 'hsl(var(--color-error))',
                                        padding: '6px 14px',
                                        borderRadius: 'var(--radius-full)',
                                        fontSize: '0.9rem',
                                        border: '1px solid rgba(255, 99, 71, 0.2)'
                                    }}>
                                        {kw}
                                    </span>
                                ))
                            ) : (
                                <div className="flex items-center gap-2" style={{ color: 'hsl(var(--color-success))' }}>
                                    <CheckCircle size={24} weight="fill" />
                                    <span>Great job! No obvious missing keywords.</span>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default JobScan;
