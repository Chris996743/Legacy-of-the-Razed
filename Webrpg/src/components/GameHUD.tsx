import React, { useEffect, useRef, useState } from 'react';
import { useGlobalStore } from '../store';
import { SpriteCompositor } from '../utils/SpriteCompositor';
import { FrameContainer } from './ui/FrameContainer';

export const GameHUD: React.FC = () => {
    const { activeCharacter } = useGlobalStore();
    const portraitCanvasRef = useRef<HTMLCanvasElement>(null);
    const [activeTab, setActiveTab] = useState<'inventory' | 'quests' | 'character' | 'abilities' | null>(null);

    useEffect(() => {
        if (portraitCanvasRef.current && activeCharacter?.appearance) {
            SpriteCompositor.compose(activeCharacter.appearance, portraitCanvasRef.current);
        }
    }, [activeCharacter]);

    if (!activeCharacter) {
        return <div style={{ padding: '2rem' }}>No active character selected. Please return to dashboard.</div>;
    }

    // Mock Stats
    const hpPercent = 85;
    const epPercent = 60;

    return (
        <div style={{ height: '100vh', display: 'flex', flexDirection: 'column', backgroundColor: '#000', overflow: 'hidden' }}>

            {/* TOP BAR */}
            <div style={{
                height: '60px',
                backgroundColor: '#111',
                borderBottom: '2px solid var(--color-gold-tarnished)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '0 2rem',
                zIndex: 10
            }}>
                <div style={{ fontFamily: 'var(--font-header)', fontSize: '1.2rem', color: 'var(--color-parchment)' }}>
                    SECTOR 7 SLUMS
                </div>
                <div style={{ color: 'var(--color-gold-tarnished)', fontWeight: 'bold' }}>
                    1,240 <span style={{ fontSize: '0.8rem', color: '#888' }}>CREDITS</span>
                </div>
            </div>

            {/* VIEWPORT AREA */}
            <div style={{ flex: 1, position: 'relative', backgroundImage: 'url("/assets/ruins_bg.jpg")', backgroundSize: 'cover', backgroundPosition: 'center' }}>

                {/* UNIT FRAME (Floating Top Left) */}
                <div style={{ position: 'absolute', top: '20px', left: '20px', display: 'flex', gap: '1rem', alignItems: 'center' }}>
                    {/* Portrait */}
                    <div style={{
                        width: '80px',
                        height: '80px',
                        borderRadius: '50%',
                        border: '3px solid var(--color-gold-tarnished)',
                        backgroundColor: '#222',
                        overflow: 'hidden',
                        position: 'relative',
                        boxShadow: '0 4px 10px rgba(0,0,0,0.8)'
                    }}>
                        <canvas ref={portraitCanvasRef} width={832} height={1344} style={{ width: '300%', position: 'absolute', top: '-20px', left: '-100%' }} />
                    </div>

                    {/* Bars */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', width: '200px' }}>
                        {/* HP */}
                        <div style={{ height: '16px', backgroundColor: '#333', border: '1px solid #555', position: 'relative' }}>
                            <div style={{ width: `${hpPercent}%`, height: '100%', backgroundColor: 'var(--color-crimson-muted)' }} />
                            <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', textAlign: 'center', fontSize: '10px', lineHeight: '14px', textShadow: '1px 1px 1px black' }}>
                                850 / 1000
                            </div>
                        </div>
                        {/* EP */}
                        <div style={{ height: '12px', backgroundColor: '#333', border: '1px solid #555', position: 'relative' }}>
                            <div style={{ width: `${epPercent}%`, height: '100%', backgroundColor: '#264e6b' }} />
                        </div>
                    </div>
                </div>

                {/* GAME CONTENT would go here (Grid, Novel, etc.) */}

            </div>

            {/* BOTTOM DOCK */}
            <div style={{
                height: activeTab ? '300px' : '80px',
                transition: 'height 0.3s ease-out',
                backgroundColor: '#1a1a1a',
                borderTop: '2px solid var(--color-gold-tarnished)',
                position: 'relative'
            }}>

                {/* Expanded Content Panel */}
                {activeTab && (
                    <div style={{ height: '220px', padding: '1rem', borderBottom: '1px solid #333' }}>
                        <FrameContainer style={{ height: '100%', padding: '1rem' }} title={activeTab.toUpperCase()}>
                            {activeTab === 'inventory' && <div style={{ display: 'grid', gridTemplateColumns: 'repeat(10, 1fr)', gap: '4px' }}>
                                {[...Array(20)].map((_, i) => (
                                    <div key={i} style={{ aspectRatio: '1', backgroundColor: '#222', border: '1px solid #444' }} />
                                ))}
                            </div>}
                            {activeTab === 'quests' && <div>No active quests.</div>}
                            {/* Add other tab contents */}
                        </FrameContainer>
                    </div>
                )}

                {/* Dock Controls */}
                <div style={{ height: '80px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '2rem', padding: '0 2rem' }}>

                    {/* Menu Tabs */}
                    <div style={{ display: 'flex', gap: '10px' }}>
                        {['inventory', 'quests', 'character', 'abilities'].map(tab => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(activeTab === tab ? null : tab as any)}
                                style={{
                                    width: '40px',
                                    height: '40px',
                                    backgroundColor: activeTab === tab ? 'var(--color-gold-tarnished)' : '#333',
                                    border: '1px solid var(--color-stone-light)',
                                    cursor: 'pointer'
                                }}
                            >
                                {/* Icon placeholder */}
                                {tab[0].toUpperCase()}
                            </button>
                        ))}
                    </div>

                    {/* Action Bar */}
                    <div style={{ flex: 1, display: 'flex', justifyContent: 'center', gap: '8px' }}>
                        {[1, 2, 3, 4, 5].map(num => (
                            <div key={num} style={{
                                width: '50px',
                                height: '50px',
                                backgroundColor: '#222',
                                border: '2px solid var(--color-stone-light)',
                                display: 'flex',
                                justifyContent: 'center',
                                alignItems: 'center',
                                color: '#555',
                                fontWeight: 'bold'
                            }}>
                                {num}
                            </div>
                        ))}
                    </div>

                    {/* System Menu */}
                    <div style={{ display: 'flex', gap: '10px' }}>
                        <button style={{ width: '40px', height: '40px', backgroundColor: '#333', border: '1px solid #555' }}>⚙</button>
                    </div>
                </div>

            </div>

        </div>
    );
};
