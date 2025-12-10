import React from 'react';

interface CyberInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    error?: string;
}

export const CyberInput: React.FC<CyberInputProps> = ({ label, error, style, ...props }) => {
    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', width: '100%', marginBottom: '1.5rem' }}>
            {label && (
                <label style={{
                    color: 'var(--color-cyber-blue)',
                    fontFamily: 'var(--font-cyber)',
                    fontSize: '0.9rem',
                    textTransform: 'uppercase',
                    letterSpacing: '1px',
                    textShadow: '0 0 5px rgba(0, 243, 255, 0.3)'
                }}>
                    {label}
                </label>
            )}

            <div style={{ position: 'relative' }}>
                <input
                    style={{
                        width: '100%',
                        padding: '12px 16px',
                        backgroundColor: 'rgba(5, 10, 20, 0.6)',
                        border: '1px solid var(--color-cyber-blue-dark)',
                        color: 'var(--color-cyber-text)',
                        fontFamily: 'var(--font-body)',
                        fontSize: '1rem',
                        outline: 'none',
                        transition: 'all 0.3s ease',
                        boxShadow: 'inset 0 0 10px rgba(0, 0, 0, 0.5)',
                        clipPath: 'polygon(10px 0, 100% 0, 100% calc(100% - 10px), calc(100% - 10px) 100%, 0 100%, 0 10px)',
                        ...style
                    }}
                    onFocus={(e) => {
                        e.currentTarget.style.borderColor = 'var(--color-cyber-blue)';
                        e.currentTarget.style.boxShadow = '0 0 15px rgba(0, 243, 255, 0.2), inset 0 0 10px rgba(0, 0, 0, 0.5)';
                        e.currentTarget.style.backgroundColor = 'rgba(5, 10, 20, 0.8)';
                    }}
                    onBlur={(e) => {
                        e.currentTarget.style.borderColor = 'var(--color-cyber-blue-dark)';
                        e.currentTarget.style.boxShadow = 'inset 0 0 10px rgba(0, 0, 0, 0.5)';
                        e.currentTarget.style.backgroundColor = 'rgba(5, 10, 20, 0.6)';
                    }}
                    {...props}
                />

                {/* Decoration Corner */}
                <div style={{
                    position: 'absolute',
                    bottom: '0',
                    right: '0',
                    width: '10px',
                    height: '10px',
                    background: 'linear-gradient(135deg, transparent 50%, var(--color-cyber-blue) 50%)',
                    pointerEvents: 'none'
                }} />
            </div>

            {error && (
                <span style={{
                    color: 'var(--color-crimson-muted)', // Maybe cleaner red for cyber? Using existing for now
                    fontSize: '0.8rem',
                    fontFamily: 'var(--font-body)'
                }}>
                    {error}
                </span>
            )}
        </div>
    );
};
