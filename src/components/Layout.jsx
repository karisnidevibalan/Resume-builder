import React from 'react';

const Layout = ({ children }) => {
    return (
        <div className="layout" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
            <header className="glass-panel" style={{
                margin: 'var(--space-4)',
                marginBottom: 0,
                padding: 'var(--space-3) 0',
                borderRadius: 'var(--radius-lg)',
                position: 'sticky',
                top: 'var(--space-4)',
                zIndex: 100
            }}>
                <div className="container flex justify-between items-center">
                    <div className="flex items-center gap-2">
                        <div style={{
                            width: '40px',
                            height: '40px',
                            borderRadius: '10px',
                            background: 'linear-gradient(135deg, hsl(var(--color-primary)), hsl(var(--color-secondary)))',
                            boxShadow: '0 0 15px hsla(var(--color-primary), 0.5)'
                        }} />
                        <h1 className="text-gradient" style={{ fontSize: 'var(--text-xl)', fontWeight: '800', letterSpacing: '-0.5px' }}>
                            ResumeAI
                        </h1>
                    </div>
                    <nav className="flex gap-4 items-center">
                        <button className="btn btn-ghost hidden-mobile">Templates</button>
                        <button className="btn btn-primary">
                            Export PDF
                        </button>
                    </nav>
                </div>
            </header>
            <main style={{ flex: 1, padding: 'var(--space-6) 0' }}>
                <div className="container">
                    {children}
                </div>
            </main>
        </div>
    );
};

export default Layout;
