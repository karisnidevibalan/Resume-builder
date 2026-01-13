import React from 'react';
import { useResume } from '../store/ResumeContext';
import { ROLES } from '../data/roles';
import RoleCard from '../components/RoleCard';
import { CheckCircle } from 'phosphor-react';

const RoleSelection = () => {
    const { state, dispatch } = useResume();

    const handleSelectRole = (role) => {
        dispatch({
            type: 'SET_ROLE_DATA', payload: {
                role: role.title,
                summary: role.suggestedSummary,
                skills: role.suggestedSkills
            }
        });
    };

    return (
        <div className="role-selection">
            <div style={{ textAlign: 'center', marginBottom: 'var(--space-6)' }}>
                <h2 className="text-gradient" style={{ fontSize: 'var(--text-3xl)', marginBottom: 'var(--space-2)' }}>Choose your Path</h2>
                <p style={{ color: 'hsl(var(--color-text-secondary))', maxWidth: '600px', margin: '0 auto' }}>
                    Select a role to auto-fill your resume with industry-standard skills and professional summaries tailored to your career.
                </p>
            </div>

            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                gap: 'var(--space-4)',
                marginBottom: 'var(--space-6)'
            }}>
                {ROLES.map(role => (
                    <RoleCard
                        key={role.id}
                        role={role}
                        onSelect={handleSelectRole}
                        isSelected={state.personalInfo.role === role.title}
                    />
                ))}
            </div>

            {state.personalInfo.role && (
                <div className="glass-panel flex items-center justify-center gap-4" style={{
                    marginTop: 'var(--space-6)',
                    padding: 'var(--space-3)',
                    background: 'rgba(var(--color-success), 0.1)',
                    borderColor: 'rgba(var(--color-success), 0.2)'
                }}>
                    <CheckCircle size={24} weight="fill" style={{ color: 'hsl(var(--color-success))' }} />
                    <p style={{ color: 'hsl(var(--color-success))', fontWeight: '600' }}>
                        {state.personalInfo.role} selected! Click 'Next' to continue customization.
                    </p>
                </div>
            )}
        </div>
    );
};

export default RoleSelection;
