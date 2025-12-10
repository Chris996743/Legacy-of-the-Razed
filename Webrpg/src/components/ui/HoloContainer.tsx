import React from 'react';

interface Props extends React.HTMLAttributes<HTMLDivElement> {
    title?: string;
}

export const HoloContainer: React.FC<Props> = ({ children, title, style, ...props }) => {
    return (
        <div style={{ position: 'relative', paddingTop: title ? '10px' : '0', ...style }} {...props}>
            {/* Floating Header */}
            {title && (
                <div style={{
                    position: 'absolute',
                    top: '0',
                    left: '20px',
                    zIndex: 10,
                    backgroundColor: 'var(--color-cyber-black)',
                    padding: '0 10px',
                    border: '1px solid var(--color-cyber-blue)',
                    color: 'var(--color-cyber-blue)',
                    fontFamily: 'var(--font-cyber)',
                    textTransform: 'uppercase',
                    letterSpacing: '2px',
                    fontSize: '0.9rem',
                    boxShadow: '0 0 10px var(--color-cyber-blue)'
                }}>
                    {title}
                </div>
            )}

            <div
                style={{
                    border: '1px solid var(--color-cyber-blue)',
                    boxShadow: '0 0 15px var(--color-cyber-grid), inset 0 0 20px rgba(0, 243, 255, 0.05)',
                    backgroundColor: 'rgba(5, 10, 20, 0.9)',
                    padding: '1.5rem',
                    position: 'relative',
                    clipPath: 'polygon(0 0, 100% 0, 100% calc(100% - 30px), calc(100% - 30px) 100%, 0 100%)', // Fixed 30px corner cut
                    backdropFilter: 'blur(5px)',
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    boxSizing: 'border-box'
                }}
            >
                {/* Decorative Corner Lines */}
                <div style={{ position: 'absolute', top: 0, left: 0, width: '20px', height: '20px', borderTop: '2px solid var(--color-cyber-blue)', borderLeft: '2px solid var(--color-cyber-blue)' }} />
                <div style={{ position: 'absolute', top: 0, right: 0, width: '20px', height: '20px', borderTop: '2px solid var(--color-cyber-blue)', borderRight: '2px solid var(--color-cyber-blue)' }} />
                <div style={{ position: 'absolute', bottom: 0, left: 0, width: '20px', height: '20px', borderBottom: '2px solid var(--color-cyber-blue)', borderLeft: '2px solid var(--color-cyber-blue)' }} />

                {children}
            </div>
        </div>
    );
};
