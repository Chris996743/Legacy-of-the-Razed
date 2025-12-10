import React from 'react';

interface Props extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary';
}

export const CyberButton: React.FC<Props> = ({ children, variant = 'primary', style, ...props }) => {
    const isPrimary = variant === 'primary';
    return (
        <button
            style={{
                padding: '12px 30px',
                backgroundColor: isPrimary ? 'rgba(0, 243, 255, 0.1)' : 'transparent',
                border: `1px solid ${isPrimary ? 'var(--color-cyber-blue)' : '#444'}`,
                color: isPrimary ? 'var(--color-cyber-blue)' : '#888',
                fontFamily: 'var(--font-cyber)',
                textTransform: 'uppercase',
                letterSpacing: '1px',
                cursor: 'pointer',
                clipPath: 'polygon(10px 0, 100% 0, 100% calc(100% - 10px), calc(100% - 10px) 100%, 0 100%, 0 10px)',
                transition: 'all 0.2s ease',
                boxShadow: isPrimary ? '0 0 10px rgba(0, 243, 255, 0.2)' : 'none',
                ...style
            }}
            onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'var(--color-cyber-blue)';
                e.currentTarget.style.color = 'var(--color-cyber-black)';
                e.currentTarget.style.boxShadow = '0 0 20px var(--color-cyber-blue)';
            }}
            onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = isPrimary ? 'rgba(0, 243, 255, 0.1)' : 'transparent';
                e.currentTarget.style.color = isPrimary ? 'var(--color-cyber-blue)' : '#888';
                e.currentTarget.style.boxShadow = isPrimary ? '0 0 10px rgba(0, 243, 255, 0.2)' : 'none';
            }}
            {...props}
        >
            {children}
        </button>
    );
};
