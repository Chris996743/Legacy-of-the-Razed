import React from 'react';

interface FrameProps extends React.HTMLAttributes<HTMLDivElement> {
    title?: string;
}

export const FrameContainer: React.FC<FrameProps> = ({ children, title, style, ...props }) => {
    const containerStyle: React.CSSProperties = {
        border: '2px solid var(--color-gold-tarnished)',
        backgroundColor: 'rgba(20, 20, 20, 0.95)',
        padding: '2rem',
        position: 'relative',
        boxShadow: '0 0 20px rgba(0,0,0,0.8)',
        ...style
    };

    const titleStyle: React.CSSProperties = {
        position: 'absolute',
        top: '-14px',
        left: '50%',
        transform: 'translateX(-50%)',
        backgroundColor: 'var(--color-obsidian)',
        color: 'var(--color-gold-tarnished)',
        padding: '0 1rem',
        fontFamily: 'var(--font-header)',
        fontSize: '1.2rem',
        whiteSpace: 'nowrap',
        border: '1px solid var(--color-gold-tarnished)'
    };

    return (
        <div style={containerStyle} {...props}>
            {title && <div style={titleStyle}>{title}</div>}
            {children}
        </div>
    );
};
