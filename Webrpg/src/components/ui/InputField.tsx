import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label?: string;
}

export const InputField: React.FC<InputProps> = ({ label, style, ...props }) => {
    const wrapperStyle: React.CSSProperties = {
        display: 'flex',
        flexDirection: 'column',
        gap: '0.5rem',
        width: '100%',
        marginBottom: '1rem'
    };

    const inputStyle: React.CSSProperties = {
        backgroundColor: 'var(--color-charcoal)',
        border: '1px solid var(--color-stone-light)',
        color: 'var(--color-parchment)',
        padding: '10px',
        fontFamily: 'var(--font-body)',
        fontSize: '1rem',
        outline: 'none',
        ...style
    };

    return (
        <div style={wrapperStyle}>
            {label && <label style={{ color: 'var(--color-gold-tarnished)', fontSize: '0.8rem', textTransform: 'uppercase' }}>{label}</label>}
            <input
                style={inputStyle}
                onFocus={(e) => e.currentTarget.style.borderColor = 'var(--color-gold-tarnished)'}
                onBlur={(e) => e.currentTarget.style.borderColor = 'var(--color-stone-light)'}
                {...props}
            />
        </div>
    );
};
