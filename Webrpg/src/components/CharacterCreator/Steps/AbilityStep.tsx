import React from 'react';
import type { ICharacterData } from '../../../schema';
import { HoloContainer } from '../../ui/HoloContainer';

interface Props {
    data: Partial<ICharacterData>;
    updateData: (updates: Partial<ICharacterData>) => void;
}

interface PathTome {
    id: string;
    name: string;
    pathName: string; // The lore name of the path
    cost: number;
    desc: string;
    icon: string;
    starterAbility: string; // Name of the ability this grants
}

const PATHS: PathTome[] = [
    {
        id: 'path_none',
        name: 'Latent Potential',
        pathName: 'Path of the Unawakened',
        cost: 0,
        desc: 'Begin your journey without modifying your DNA. You remain pure, waiting for a future power source to reveal itself.',
        icon: '🚫',
        starterAbility: 'None'
    },
    {
        id: 'tome_speed',
        name: 'Velocity Manifesto',
        pathName: 'Path of the Volt',
        cost: 800,
        desc: 'Injects the hyper-active Yellow-Strand DNA. Mastery over time-perception and speed.',
        icon: '⚡',
        starterAbility: 'Adrenaline Overdrive'
    },
    {
        id: 'tome_mend',
        name: 'Biotic Manual',
        pathName: 'Path of the Life-Weaver',
        cost: 900,
        desc: 'Injects the self-replicating Green-Strand DNA. Mastery over flesh and repair.',
        icon: '❤️',
        starterAbility: 'Nanobot Reconstruction'
    },
    {
        id: 'tome_pyro',
        name: 'Codex of Embers',
        pathName: 'Path of the Inferno',
        cost: 1200,
        desc: 'Injects the volatile Red-Strand DNA. Mastery over heat and plasma.',
        icon: '🔥',
        starterAbility: 'Inferno Engine'
    },
    {
        id: 'tome_iron',
        name: 'Titan\'s Blueprint',
        pathName: 'Path of the Colossus',
        cost: 2200,
        desc: 'Injects the dense Grey-Strand DNA. Mastery over density and durability.',
        icon: '🛡️',
        starterAbility: 'Ferro-Dermis'
    },
    {
        id: 'tome_tk',
        name: 'Psionic Primer',
        pathName: 'Path of the Mind',
        cost: 2500,
        desc: 'Injects the resonant Blue-Strand DNA. Mastery over matter and force.',
        icon: '🧠',
        starterAbility: 'Kinetic Amplifier'
    }
];

export const AbilityStep: React.FC<Props> = ({ data, updateData }) => {
    const currentMoney = data.money || 0;
    const selectedAbility = data.abilities?.[0]; // Assume single selection implies path
    const [errorMsg, setErrorMsg] = React.useState<string | null>(null);

    const handleSelect = (tome: PathTome) => {
        setErrorMsg(null); // Clear error on try

        // If already selected, deselect (refund)
        if (selectedAbility === tome.id) {
            updateData({
                abilities: [],
                money: currentMoney + tome.cost
            });
            return;
        }

        // Switching Logic
        let availableFunds = currentMoney;
        if (selectedAbility) {
            const oldTome = PATHS.find(t => t.id === selectedAbility);
            if (oldTome) availableFunds += oldTome.cost;
        }

        if (tome.cost === 0 || availableFunds >= tome.cost) {
            updateData({
                abilities: [tome.id],
                money: availableFunds - tome.cost
            });
        } else {
            console.log("Not enough funds!");
            setErrorMsg("Insufficient Units! Choose a path within your means.");
        }
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', height: '100%', paddingBottom: '2rem' }}>
            <h2 style={{
                textAlign: 'center',
                marginBottom: '0.5rem',
                fontFamily: 'var(--font-cyber)',
                color: 'var(--color-cyber-text)',
                textTransform: 'uppercase',
                letterSpacing: '4px',
                textShadow: '0 0 10px var(--color-cyber-blue-dark)'
            }}>
                Select Your Genetic Path
            </h2>
            <p style={{
                textAlign: 'center',
                color: 'var(--color-crimson-muted)',
                marginBottom: '0.5rem',
                fontFamily: 'var(--font-cyber)',
                letterSpacing: '1px',
                fontSize: '0.9rem'
            }}>
                ⚠ WARNING: PATH SELECTION LOCKS YOUR DNA. SUBSEQUENT BOOKS MUST MATCH THIS PATH.
            </p>

            {/* Error Message */}
            {errorMsg && (
                <div style={{
                    textAlign: 'center',
                    color: '#ff003c',
                    fontFamily: 'var(--font-cyber)',
                    fontWeight: 'bold',
                    marginBottom: '0.5rem',
                    textShadow: '0 0 5px red'
                }}>
                    [{errorMsg}]
                </div>
            )}

            {/* Money Display */}
            <div style={{
                textAlign: 'center',
                marginBottom: '2rem',
                fontSize: '1.2rem',
                color: 'var(--color-gold-tarnished)',
                fontFamily: 'var(--font-cyber)',
                textShadow: '0 0 5px rgba(255, 215, 0, 0.5)'
            }}>
                AVAILABLE FUNDS: {currentMoney} UNITS
            </div>

            <div style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '1.5rem',
                padding: '0 1rem',
                justifyContent: 'center',
            }}>
                {PATHS.map((tome) => {
                    const isSelected = selectedAbility === tome.id;
                    const canAfford = tome.cost === 0 || (currentMoney + (selectedAbility ? (PATHS.find(t => t.id === selectedAbility)?.cost || 0) : 0)) >= tome.cost;
                    const isDisabled = !isSelected && !canAfford;

                    return (
                        <div
                            key={tome.id}
                            onClick={() => handleSelect(tome)} // Allow click to trigger error message
                            style={{
                                cursor: 'pointer',
                                width: '280px',
                                flex: '0 0 auto',
                                opacity: isDisabled ? 0.6 : 1,
                                filter: isDisabled ? 'grayscale(0.8)' : 'none'
                            }}
                        >
                            <HoloContainer
                                style={{
                                    height: 'auto',
                                    minHeight: '280px',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    padding: '1.5rem',
                                    transition: 'all 0.3s ease',
                                    transform: isSelected ? 'scale(1.05)' : 'scale(1)',
                                    borderColor: isSelected ? 'var(--color-cyber-blue)' : (isDisabled ? 'var(--color-crimson-muted)' : 'var(--color-cyber-blue-dark)'),
                                    backgroundColor: isSelected ? 'rgba(0, 243, 255, 0.1)' : 'rgba(5, 10, 20, 0.9)',
                                    justifyContent: 'space-between'
                                }}
                            >
                                <div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                                        <span style={{ fontSize: '2rem' }}>{tome.icon}</span>
                                        {tome.cost > 0 ? (
                                            <span style={{
                                                color: canAfford || isSelected ? 'var(--color-gold-tarnished)' : 'var(--color-crimson-muted)',
                                                fontFamily: 'var(--font-cyber)',
                                                fontWeight: 'bold'
                                            }}>
                                                {tome.cost} U
                                            </span>
                                        ) : (
                                            <span style={{ color: 'var(--color-cyber-text)', fontSize: '0.8rem' }}>FREE</span>
                                        )}
                                    </div>

                                    <h4 style={{
                                        margin: '0 0 0.2rem 0',
                                        color: isSelected ? 'var(--color-cyber-blue)' : 'var(--color-parchment)',
                                        fontFamily: 'var(--font-cyber)',
                                        letterSpacing: '1px',
                                        fontSize: '1rem'
                                    }}>
                                        {tome.name}
                                    </h4>

                                    <div style={{
                                        color: 'var(--color-crimson-muted)',
                                        fontSize: '0.75rem',
                                        textTransform: 'uppercase',
                                        marginBottom: '0.5rem',
                                        fontFamily: 'var(--font-cyber)'
                                    }}>
                                        {tome.pathName}
                                    </div>

                                    <p style={{
                                        margin: 0,
                                        fontSize: '0.9rem',
                                        lineHeight: '1.4',
                                        color: '#aaa',
                                        marginBottom: '1rem'
                                    }}>
                                        {tome.desc}
                                    </p>
                                </div>

                                <div style={{
                                    borderTop: '1px solid var(--color-cyber-blue-dark)',
                                    paddingTop: '0.5rem',
                                    marginTop: 'auto'
                                }}>
                                    <span style={{ fontSize: '0.7rem', color: '#666', textTransform: 'uppercase' }}>Grants Ability:</span>
                                    <div style={{ color: 'var(--color-cyber-blue)', fontSize: '0.9rem' }}>
                                        {tome.starterAbility}
                                    </div>
                                </div>

                                {isSelected && (
                                    <div style={{
                                        position: 'absolute',
                                        bottom: '10px',
                                        right: '10px',
                                        color: 'var(--color-cyber-blue)',
                                        fontSize: '1.2rem'

                                    }}>
                                        ✔️
                                    </div>
                                )}
                            </HoloContainer>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};
