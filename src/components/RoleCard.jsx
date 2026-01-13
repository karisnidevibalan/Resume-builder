import React from 'react';
import { CaretRight, Sparkle } from 'phosphor-react';

const RoleCard = ({ role, onSelect, isSelected }) => {
    return (
        <div
            className={`glass-card role-card ${isSelected ? 'selected' : ''}`}
            onClick={() => onSelect(role)}
            style={{
                cursor: 'pointer',
                borderColor: isSelected ? 'hsla(var(--color-primary), 0.5)' : undefined,
                background: isSelected ? 'linear-gradient(135deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.02) 100%)' : undefined,
                boxShadow: isSelected ? 'var(--glow-primary)' : undefined,
                position: 'relative',
                overflow: 'hidden'
            }}
        >
            {isSelected && (
                <div style={{
                    position: 'absolute',
                    top: 0, left: 0, width: '4px', height: '100%',
                    background: 'hsl(var(--color-primary))'
                }} />
            )}

            <div className="flex justify-between items-center" style={{ marginBottom: 'var(--space-2)' }}>
                <h3 style={{ fontSize: 'var(--text-lg)', fontWeight: '600' }}>{role.title}</h3>
                {isSelected ?
                    <CaretRight size={24} color="hsl(var(--color-primary))" weight="bold" /> :
                    <Sparkle size={20} color="hsl(var(--color-secondary))" weight="duotone" style={{ opacity: 0.5 }} />
                }
            </div>

            <p style={{ color: 'hsl(var(--color-text-secondary))', fontSize: 'var(--text-sm)', lineHeight: '1.5', marginBottom: 'var(--space-3)' }}>
                {role.description}
            </p>

            <div className="flex" style={{ gap: 'var(--space-2)', flexWrap: 'wrap' }}>
                {role.suggestedSkills.slice(0, 4).map(skill => (
                    <span key={skill} style={{
                        fontSize: '0.75rem',
                        padding: '4px 10px',
                        borderRadius: 'var(--radius-full)',
                        background: 'rgba(255, 255, 255, 0.05)',
                        border: '1px solid var(--glass-border)',
                        color: 'hsl(var(--color-text-secondary))'
                    }}>
                        {skill}
                    </span>
                ))}
                {role.suggestedSkills.length > 4 &&
                    <span style={{ fontSize: '0.75rem', color: 'hsl(var(--color-text-muted))', alignSelf: 'center' }}>
                        +{role.suggestedSkills.length - 4}
                    </span>
                }
            </div>
        </div>
    );
};

export default RoleCard;
