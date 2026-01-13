import React, { useRef, useEffect } from 'react';
import { useResume } from '../store/ResumeContext';
import { Microphone, MagicWand, Trash, Palette, FileText, User } from 'phosphor-react';
import useVoiceInput from '../hooks/useVoiceInput';

const Editor = () => {
    const { state, dispatch } = useResume();

    // Voice Input Logic
    const handleVoiceResult = (text) => {
        const newSummary = state.personalInfo.summary ? `${state.personalInfo.summary} ${text}` : text;
        dispatch({ type: 'UPDATE_PERSONAL_INFO', payload: { summary: newSummary } });
    };
    const { isListening, startListening, support: voiceSupport } = useVoiceInput(handleVoiceResult);

    // AI Suggestion Logic (Mock)
    const handleAIEnhance = () => {
        const enhancements = [
            " Proven track record of delivering high-quality software solutions.",
            " Adept at collaborating with cross-functional teams to drive project success.",
            " Strong problem-solving skills and a passion for continuous learning."
        ];
        const randomEnhancement = enhancements[Math.floor(Math.random() * enhancements.length)];
        const newSummary = state.personalInfo.summary + randomEnhancement;
        dispatch({ type: 'UPDATE_PERSONAL_INFO', payload: { summary: newSummary } });
    };

    return (
        <div className="editor-container grid-cols-2" style={{ alignItems: 'start' }}>
            {/* Left Panel: Editor Inputs */}
            <div className="editor-form flex flex-col gap-4">
                <div style={{ marginBottom: 'var(--space-2)' }}>
                    <h2 className="text-gradient" style={{ fontSize: 'var(--text-2xl)' }}>Customize Resume</h2>
                    <p style={{ color: 'hsl(var(--color-text-secondary))' }}>Fine-tune your details and design.</p>
                </div>

                {/* Design Section */}
                <div className="glass-panel" style={{ padding: 'var(--space-4)' }}>
                    <h3 className="flex items-center gap-2" style={{ marginBottom: 'var(--space-3)', fontSize: 'var(--text-lg)' }}>
                        <Palette size={20} className="text-gradient" /> Design & Theme
                    </h3>

                    <div className="flex gap-4 flex-col">
                        <div>
                            <label>Font Style</label>
                            <div className="flex gap-2">
                                <button
                                    className={`btn ${state.theme?.font === 'serif' ? 'btn-primary' : 'btn-secondary'}`}
                                    onClick={() => dispatch({ type: 'UPDATE_THEME', payload: { font: 'serif' } })}
                                    style={{ flex: 1, fontFamily: 'Times New Roman' }}
                                >Serif</button>
                                <button
                                    className={`btn ${state.theme?.font === 'sans' ? 'btn-primary' : 'btn-secondary'}`}
                                    onClick={() => dispatch({ type: 'UPDATE_THEME', payload: { font: 'sans' } })}
                                    style={{ flex: 1, fontFamily: 'Arial' }}
                                >Sans</button>
                            </div>
                        </div>

                        <div>
                            <label>Accent Color</label>
                            <div className="flex gap-2 items-center">
                                <input
                                    type="color"
                                    value={state.theme?.accentColor || '#000000'}
                                    onChange={(e) => dispatch({ type: 'UPDATE_THEME', payload: { accentColor: e.target.value } })}
                                    style={{ height: '40px', padding: '2px', cursor: 'pointer', flex: '0 0 60px' }}
                                />
                                <span style={{ color: 'hsl(var(--color-text-secondary))', fontSize: 'var(--text-sm)' }}>
                                    Pick a color to highlight headings and key elements.
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Details Section */}
                <div className="glass-panel" style={{ padding: 'var(--space-4)' }}>
                    <h3 className="flex items-center gap-2" style={{ marginBottom: 'var(--space-3)', fontSize: 'var(--text-lg)' }}>
                        <User size={20} /> Personal Info
                    </h3>

                    <div className="flex flex-col gap-4">
                        <div>
                            <label>Full Name</label>
                            <input
                                type="text"
                                placeholder="e.g. John Doe"
                                value={state.personalInfo.fullName}
                                onChange={(e) => dispatch({ type: 'UPDATE_PERSONAL_INFO', payload: { fullName: e.target.value } })}
                            />
                        </div>

                        <div>
                            <label>Job Title</label>
                            <input
                                type="text"
                                placeholder="e.g. Senior Software Engineer"
                                value={state.personalInfo.role}
                                onChange={(e) => dispatch({ type: 'UPDATE_PERSONAL_INFO', payload: { role: e.target.value } })}
                            />
                        </div>

                        <div style={{ position: 'relative' }}>
                            <label>Professional Summary</label>
                            <textarea
                                rows={8}
                                placeholder="Write a compelled summary..."
                                value={state.personalInfo.summary}
                                onChange={(e) => dispatch({ type: 'UPDATE_PERSONAL_INFO', payload: { summary: e.target.value } })}
                                style={{ resize: 'vertical', paddingBottom: '40px' }}
                            />

                            <div style={{ position: 'absolute', bottom: '12px', right: '12px', display: 'flex', gap: 'var(--space-2)' }}>
                                {voiceSupport && (
                                    <button
                                        className="btn"
                                        onClick={startListening}
                                        title="Dictate Summary"
                                        style={{
                                            padding: '8px',
                                            borderRadius: 'var(--radius-full)',
                                            background: isListening ? 'hsl(var(--color-error))' : 'rgba(255,255,255,0.1)',
                                            color: 'white',
                                            border: '1px solid var(--glass-border)'
                                        }}
                                    >
                                        <Microphone size={18} weight={isListening ? "fill" : "regular"} />
                                    </button>
                                )}
                                <button
                                    className="btn"
                                    onClick={handleAIEnhance}
                                    title="AI Enhance"
                                    style={{
                                        padding: '8px',
                                        borderRadius: 'var(--radius-full)',
                                        background: 'linear-gradient(135deg, hsl(var(--color-primary)), hsl(var(--color-secondary)))',
                                        color: 'white',
                                        boxShadow: '0 0 10px hsla(var(--color-primary), 0.5)'
                                    }}
                                >
                                    <MagicWand size={18} weight="fill" />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Skills Section */}
                <div className="glass-panel" style={{ padding: 'var(--space-4)' }}>
                    <h3 className="flex items-center gap-2" style={{ marginBottom: 'var(--space-3)', fontSize: 'var(--text-lg)' }}>
                        <FileText size={20} /> Skills
                    </h3>
                    <div className="flex" style={{ flexWrap: 'wrap', gap: 'var(--space-2)' }}>
                        {state.skills.map(skill => (
                            <span key={skill} style={{
                                background: 'rgba(255, 255, 255, 0.05)',
                                color: 'hsl(var(--color-text-main))',
                                padding: '6px 12px',
                                borderRadius: 'var(--radius-full)',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '8px',
                                border: '1px solid var(--glass-border)',
                                fontSize: 'var(--text-sm)'
                            }}>
                                {skill}
                                <button
                                    onClick={() => dispatch({ type: 'REMOVE_SKILL', payload: skill })}
                                    style={{ color: 'hsl(var(--color-text-muted))', display: 'flex' }}
                                    className="hover:text-error"
                                ><Trash size={14} /></button>
                            </span>
                        ))}
                    </div>
                </div>
            </div>

            {/* Right Panel: Live Preview */}
            <div className="preview-section glass-panel" style={{
                position: 'sticky',
                top: 'calc(var(--space-4) + 80px)', // Offset for header + margin
                height: 'calc(100vh - 120px)',
                overflow: 'hidden',
                padding: 0,
                display: 'flex',
                flexDirection: 'column'
            }}>
                <div style={{ padding: 'var(--space-3)', borderBottom: '1px solid var(--glass-border)', background: 'rgba(0,0,0,0.2)' }}>
                    <h3 className="text-gradient" style={{ fontSize: 'var(--text-lg)', textAlign: 'center' }}>Live Preview</h3>
                </div>

                <div style={{
                    flex: 1,
                    overflowY: 'auto',
                    padding: 'var(--space-6)',
                    background: 'white', // Paper background
                    color: 'black'
                }}>
                    {/* ATS Friendly Template - Simple, clean, high contrast */}
                    <div style={{
                        fontFamily: state.theme?.font === 'sans' ? 'Arial, sans-serif' : 'Times New Roman, serif',
                        maxWidth: '800px',
                        margin: '0 auto',
                        minHeight: '100%'
                    }}>
                        <div style={{ borderBottom: `2px solid ${state.theme?.accentColor || '#000'}`, paddingBottom: '20px', marginBottom: '20px' }}>
                            <h1 style={{ fontSize: '2.5rem', margin: 0, textTransform: 'uppercase', color: state.theme?.accentColor || '#000' }}>{state.personalInfo.fullName || 'Your Name'}</h1>
                            <p style={{ fontSize: '1.2rem', margin: '5px 0 0 0', fontWeight: 'bold', color: '#333' }}>{state.personalInfo.role || 'Job Title'}</p>
                        </div>

                        <section style={{ marginBottom: '20px' }}>
                            <h3 style={{ textTransform: 'uppercase', borderBottom: '1px solid #ccc', paddingBottom: '5px', marginBottom: '10px', fontSize: '1rem', letterSpacing: '1px', color: '#555' }}>Professional Summary</h3>
                            <p style={{ lineHeight: '1.6', color: '#000' }}>{state.personalInfo.summary || 'Summary goes here...'}</p>
                        </section>

                        <section>
                            <h3 style={{ textTransform: 'uppercase', borderBottom: '1px solid #ccc', paddingBottom: '5px', marginBottom: '10px', fontSize: '1rem', letterSpacing: '1px', color: '#555' }}>Skills</h3>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                                {state.skills.length > 0 ? state.skills.join(', ') : 'List your skills here...'}
                            </div>
                        </section>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Editor;
