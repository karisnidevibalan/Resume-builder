import React, { useState } from 'react';
import Layout from './components/Layout';
import RoleSelection from './features/RoleSelection';
import Editor from './features/Editor';
import JobScan from './features/JobScan';
import { useResume } from './store/ResumeContext';
import { MagnifyingGlass, Sparkle } from 'phosphor-react';

const Pages = () => {
  const { state } = useResume();
  const [step, setStep] = useState('role-selection');

  const handleNext = () => {
    setStep('editor');
    window.scrollTo(0, 0);
  };

  return (
    <Layout>
      {step === 'role-selection' && (
        <div className="flex flex-col gap-4 fade-in">
          <RoleSelection />
          {state.personalInfo.role && (
            <div className="flex justify-center" style={{ marginTop: 'var(--space-4)' }}>
              <button className="btn btn-primary" onClick={handleNext} style={{ padding: '1rem 2rem', fontSize: 'var(--text-lg)' }}>
                Next: Customize Resume <Sparkle weight="fill" />
              </button>
            </div>
          )}
        </div>
      )}
      {step === 'editor' && (
        <div className="fade-in">
          <Editor />
          <div className="glass-panel" style={{
            marginTop: 'var(--space-6)',
            padding: 'var(--space-4)',
            display: 'flex',
            justifyContent: 'center',
            position: 'sticky',
            bottom: 'var(--space-4)',
            zIndex: 50
          }}>
            <button className="btn btn-primary" onClick={() => { setStep('job-scan'); window.scrollTo(0, 0); }}>
              <MagnifyingGlass size={20} weight="bold" /> Analyze match with Job Description
            </button>
          </div>
        </div>
      )}
      {step === 'job-scan' && (
        <div className="fade-in">
          <JobScan onBack={() => { setStep('editor'); window.scrollTo(0, 0); }} />
        </div>
      )}
    </Layout>
  );
}

function App() {
  return (
    <Pages />
  );
}

export default App;
