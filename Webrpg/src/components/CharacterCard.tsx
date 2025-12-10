import React, { useEffect, useRef } from 'react';
import type { ICharacterData } from '../schema';
import { SpriteCompositor } from '../utils/SpriteCompositor';
import { CyberButton } from './ui/CyberButton';
import { HoloContainer } from './ui/HoloContainer';

interface CharacterCardProps {
    character: ICharacterData;
    onPlay: (char: ICharacterData) => void;
}

export const CharacterCard: React.FC<CharacterCardProps> = ({ character, onPlay }) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        if (canvasRef.current) {
            SpriteCompositor.compose(character.appearance, canvasRef.current);
        }
    }, [character.appearance]);

    return (
        <HoloContainer style={{ width: '100%', padding: '0', overflow: 'hidden', height: '120px' }}>
            <div style={{ display: 'flex', height: '100%', alignItems: 'center' }}>

                {/* 1. Portrait (Square) */}
                <div style={{
                    width: '120px',
                    height: '100%',
                    backgroundColor: 'rgba(5, 10, 20, 0.5)',
                    borderRight: '1px solid var(--color-cyber-blue)',
                    position: 'relative',
                    flexShrink: 0,
                    overflow: 'hidden'
                }}>
                    <div style={{
                        position: 'absolute', top: 0, left: 0, width: '100%', height: '100%',
                        background: 'radial-gradient(circle at center, rgba(0, 243, 255, 0.1) 0%, transparent 70%)'
                    }} />

                    {/* Zoomed in Canvas for Portrait effect */}
                    <canvas
                        ref={canvasRef}
                        width={832}
                        height={1344}
                        style={{
                            width: '300%',
                            position: 'absolute',
                            top: '-20px',
                            left: '-100%',
                            filter: 'drop-shadow(0 0 5px rgba(0,0,0,0.8))'
                        }}
                    />
                </div>

                {/* 2. Info Panel (Middle) */}
                <div style={{ flex: 1, padding: '0 2rem', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                    <h3 style={{ margin: 0, fontSize: '1.6rem', color: 'var(--color-cyber-text)', fontFamily: 'var(--font-header)', letterSpacing: '1px' }}>
                        {character.name}
                    </h3>
                    <div style={{ fontSize: '0.9rem', color: 'var(--color-cyber-blue)', fontFamily: 'var(--font-cyber)', textTransform: 'uppercase', marginTop: '5px' }}>
                        Lvl {character.level} • {character.background}
                    </div>
                </div>

                {/* 3. Actions (Right) */}
                <div style={{ padding: '0 2rem', display: 'flex', gap: '1rem', alignItems: 'center' }}>
                    {/* Delete Button (Red) */}
                    <button style={{
                        padding: '10px 20px',
                        backgroundColor: 'rgba(100, 0, 0, 0.3)',
                        border: '1px solid var(--color-crimson-muted)',
                        color: 'var(--color-crimson-muted)',
                        fontFamily: 'var(--font-cyber)',
                        textTransform: 'uppercase',
                        letterSpacing: '1px',
                        cursor: 'pointer',
                        clipPath: 'polygon(10px 0, 100% 0, 100% 100%, 0 100%, 0 10px)',
                        transition: 'all 0.2s ease',
                        boxShadow: '0 0 5px rgba(255, 0, 0, 0.1)'
                    }}
                        onMouseEnter={e => {
                            e.currentTarget.style.backgroundColor = 'var(--color-crimson-muted)';
                            e.currentTarget.style.color = '#fff';
                            e.currentTarget.style.boxShadow = '0 0 15px rgba(255, 0, 0, 0.5)';
                        }}
                        onMouseLeave={e => {
                            e.currentTarget.style.backgroundColor = 'rgba(100, 0, 0, 0.3)';
                            e.currentTarget.style.color = 'var(--color-crimson-muted)';
                            e.currentTarget.style.boxShadow = '0 0 5px rgba(255, 0, 0, 0.1)';
                        }}
                    >
                        DELETE
                    </button>

                    {/* Select Button (Blue) */}
                    <CyberButton variant="primary" onClick={() => onPlay(character)} style={{ width: '120px' }}>
                        SELECT
                    </CyberButton>
                </div>

            </div>
        </HoloContainer>
    );
};

interface EmptySlotProps {
    onClick: () => void;
}

export const EmptyCharacterSlot: React.FC<EmptySlotProps> = ({ onClick }) => {
    return (
        <div
            onClick={onClick}
            style={{
                border: '1px dashed var(--color-cyber-blue-dark)',
                width: '100%',
                height: '120px',
                display: 'flex',
                gap: '2rem',
                alignItems: 'center',
                cursor: 'pointer',
                color: 'var(--color-cyber-blue-dark)',
                transition: 'all 0.2s',
                backgroundColor: 'rgba(0, 243, 255, 0.02)',
                position: 'relative',
                paddingLeft: '30px'
            }}
            onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'var(--color-cyber-blue)';
                e.currentTarget.style.color = 'var(--color-cyber-blue)';
                e.currentTarget.style.backgroundColor = 'rgba(0, 243, 255, 0.08)';
                e.currentTarget.style.boxShadow = '0 0 20px rgba(0, 243, 255, 0.1)';
            }}
            onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'var(--color-cyber-blue-dark)';
                e.currentTarget.style.color = 'var(--color-cyber-blue-dark)';
                e.currentTarget.style.backgroundColor = 'rgba(0, 243, 255, 0.02)';
                e.currentTarget.style.boxShadow = 'none';
            }}
        >
            <div style={{ fontSize: '3rem', fontWeight: 'lighter', fontFamily: 'var(--font-cyber)', width: '80px', textAlign: 'center' }}>+</div>
            <div style={{ fontFamily: 'var(--font-cyber)', letterSpacing: '2px', fontSize: '1.2rem' }}>CREATE NEW IDENTITY</div>

            {/* Tech Decoration */}
            <div style={{ position: 'absolute', top: '10px', left: '10px', width: '10px', height: '10px', borderTop: '2px solid currentColor', borderLeft: '2px solid currentColor' }} />
            <div style={{ position: 'absolute', bottom: '10px', right: '10px', width: '10px', height: '10px', borderBottom: '2px solid currentColor', borderRight: '2px solid currentColor' }} />
        </div>
    );
};
