import React from 'react';
import type { ICharacterData } from '../../../schema';
import { BackgroundType } from '../../../schema';
import { HoloContainer } from '../../ui/HoloContainer';

interface Props {
    data: Partial<ICharacterData>;
    updateData: (updates: Partial<ICharacterData>) => void;
}

// Base Stats (Constants for reference)
const BASE_STATS = { strength: 8, agility: 8, charisma: 8, deviantStrands: 5 };

// Configuration for Stats & Descriptions
const BACKGROUND_CONFIG: Record<string, {
    label: string,
    image: string,
    desc: string,
    modifiers: { strength: number, agility: number, charisma: number, deviantStrands: number, money: number }
}> = {
    [BackgroundType.OrphanNobody]: {
        label: "ORPHAN",
        image: "Orphan.png",
        desc: "You have no name, no family, and no past. The streets were your cradle, and survival your only teacher. You move unseen. (+2 Agility, +1 Charisma, +1 Strength, 0 Units)",
        modifiers: { strength: 1, agility: 2, charisma: 1, deviantStrands: 0, money: 0 }
    },
    [BackgroundType.MilitaryFamily]: {
        label: "MILITARY FAMILY",
        image: "Military Family.png",
        desc: "Your bloodline is written in gunpowder. Raised in the barracks, you were drilled in the art of war before you could walk. (+2 Strength, +2 Agility, -2 Charisma, +1000 Units)",
        modifiers: { strength: 2, agility: 2, charisma: -2, deviantStrands: 0, money: 1000 }
    },
    [BackgroundType.NobleScion]: {
        label: "NOBLE",
        image: "Noble.png",
        desc: "Born to the high spires, you view the world from a throne of glass. Your words carry the weight of law. (+3 Charisma, -2 Strength, -1 Agility, +5000 Units)",
        modifiers: { strength: -2, agility: -1, charisma: 3, deviantStrands: 0, money: 5000 }
    },
    [BackgroundType.StreetUrchin]: {
        label: "STREET URCHIN",
        image: "Street Urchin.png",
        desc: "The city's underbelly is your playground. You know every back alley, every fence, and every hustle. (+2 Charisma, +2 Agility, +800 Units)",
        modifiers: { strength: 0, agility: 2, charisma: 2, deviantStrands: 0, money: 800 }
    },
    [BackgroundType.Scholar]: {
        label: "SCHOLAR",
        image: "Scholar.png",
        desc: "You sought answers where others feared to look. In the archives, you unlocked the secrets of Deviant Science. (+15 Deviant Strands, -300 Units)",
        modifiers: { strength: 0, agility: 0, charisma: 0, deviantStrands: 15, money: -300 }
    }
};

export const OriginStep: React.FC<Props> = ({ data, updateData }) => {

    const handleSelect = (bgKey: BackgroundType) => {
        const config = BACKGROUND_CONFIG[bgKey];
        const mods = config.modifiers;

        const newStats = {
            strength: BASE_STATS.strength + mods.strength,
            agility: BASE_STATS.agility + mods.agility,
            charisma: BASE_STATS.charisma + mods.charisma,
            deviantStrands: BASE_STATS.deviantStrands + mods.deviantStrands
        };

        updateData({
            background: bgKey,
            stats: newStats,
            money: mods.money
        });
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', paddingBottom: '2rem' }}>
            <h2 style={{
                textAlign: 'center',
                marginBottom: '2rem',
                fontFamily: 'var(--font-cyber)',
                color: 'var(--color-cyber-text)',
                textTransform: 'uppercase',
                letterSpacing: '4px',
                textShadow: '0 0 10px var(--color-cyber-blue-dark)'
            }}>
                Select Your Origin
            </h2>

            <div style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '1rem',
                padding: '0 1rem',
                justifyContent: 'center',
                // Removed overflowY so parent handles scrolling
            }}>
                {Object.values(BackgroundType).map((bgKey) => {
                    const config = BACKGROUND_CONFIG[bgKey];
                    const isSelected = data.background === bgKey;

                    return (
                        <div
                            key={bgKey}
                            onClick={() => handleSelect(bgKey as BackgroundType)}
                            style={{
                                cursor: 'pointer',
                                perspective: '1000px',
                                width: '400px',
                                flex: '0 0 auto'
                            }}
                        >
                            <HoloContainer
                                style={{
                                    height: '450px', // Increased height to fit full description
                                    display: 'flex',
                                    flexDirection: 'column',
                                    padding: '0',
                                    transition: 'all 0.3s ease',
                                    transform: isSelected ? 'scale(1.05) translateY(-10px)' : 'scale(1)',
                                    opacity: isSelected ? 1 : 0.7,
                                    borderColor: isSelected ? 'var(--color-cyber-blue)' : 'var(--color-cyber-blue-dark)'
                                }}
                            >
                                {/* Image Area */}
                                <div style={{
                                    flex: 2,
                                    overflow: 'hidden',
                                    borderBottom: '1px solid var(--color-cyber-blue-dark)',
                                    position: 'relative'
                                }}>
                                    <img
                                        src={`/assets/backgrounds/${config.image}`}
                                        alt={config.label}
                                        style={{
                                            width: '100%',
                                            height: '100%',
                                            objectFit: 'cover',
                                            transition: 'transform 0.5s ease',
                                        }}
                                        className="bg-card-img"
                                    />
                                    {isSelected && <div style={{
                                        position: 'absolute',
                                        inset: 0,
                                        background: 'linear-gradient(to top, rgba(0, 243, 255, 0.4), transparent)',
                                        pointerEvents: 'none'
                                    }} />}
                                </div>

                                {/* Text Area */}
                                <div style={{
                                    flex: 2, // Gave text more space
                                    padding: '1rem',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    justifyContent: 'flex-start',
                                    background: isSelected ? 'rgba(0, 243, 255, 0.05)' : 'transparent',
                                    overflowY: 'auto'
                                }}>
                                    <h4 style={{
                                        margin: '0 0 0.5rem 0',
                                        color: isSelected ? 'var(--color-cyber-blue)' : 'var(--color-parchment)',
                                        fontFamily: 'var(--font-cyber)',
                                        letterSpacing: '1px',
                                        fontSize: '0.9rem'
                                    }}>
                                        {config.label}
                                    </h4>
                                    <p style={{
                                        margin: 0,
                                        fontSize: '0.8rem',
                                        lineHeight: '1.4',
                                        color: '#aaa'
                                    }}>
                                        {config.desc}
                                    </p>
                                </div>
                            </HoloContainer>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};
