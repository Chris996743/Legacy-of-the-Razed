import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'danger';
}

export const StoneButton: React.FC<ButtonProps> = ({ children, variant = 'primary', style, ...props }) => {
    const baseStyle: React.CSSProperties = {
        padding: '12px 24px',
        backgroundColor: variant === 'primary' ? 'var(--color-stone-dark)' : 'transparent',
        color: variant === 'primary' ? 'var(--color-parchment)' : 'var(--color-gold-tarnished)',
        border: '2px solid var(--color-stone-light)',
        borderImage: variant === 'primary'
            ? 'linear-gradient(to bottom, #666, #333) 1'
            : 'none',
        boxShadow: variant === 'primary' ? '0 4px 0 #1a1a1a' : 'none',
        cursor: 'pointer',
        textTransform: 'uppercase',
        fontWeight: 'bold',
        fontSize: '0.9rem',
        transition: 'transform 0.1s, box-shadow 0.1s',
        ...style
    };

    return (
        <button
            {...props}
            style={baseStyle}
            onMouseDown={(e) => {
                e.currentTarget.style.transform = 'translateY(2px)';
                e.currentTarget.style.boxShadow = '0 2px 0 #1a1a1a';
            }}
            onMouseUp={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 4px 0 #1a1a1a';
            }}
        >
            {children}
        </button>
    );
};
