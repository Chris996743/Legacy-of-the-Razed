import React, { useRef, useEffect } from 'react';

import type { ICharacterAppearance, ICharacterData } from '../../../schema';
import { BackgroundType } from '../../../schema';
import { SpriteCompositor } from '../../../utils/SpriteCompositor';
import { LPC_ANIMATIONS, GENDER_RESTRICTIONS } from '../../../utils/LPCConfig';

// --- OPTIONS ---
const OPTIONS = {
    body: ['male', 'female'],
    skin: ['amber', 'black', 'bronze', 'brown', 'light', 'olive', 'taupe'],
    hairStyle: [
        // Afro
        'Afro', 'Natural', 'Dreadlocks short', 'Twists fade', 'Twists straight', 'Dreadlocks long', 'Flat top straight', 'Flat top fade', 'Cornrows',
        // Curly
        'Jewfro', 'Curly short', 'Curly long', 'Large Curls', 'Large Curls XLong',
        // Bald/shaved
        'Balding', 'Longhawk', 'Shorthawk', 'High and tight', 'Buzzcut',
        // Short
        'Plain', 'Pixie', 'Page', 'Page2', 'Idol', 'Mop', 'Parted', 'Parted 2', 'Parted 3', 'Side Parted w/Bangs', 'Side Parted w/Bangs 2',
        'Messy1', 'Messy2', 'Messy3', 'Bedhead', 'Unkempt', 'Bangs', 'Bangsshort', 'Swoop', 'Side Swoop', 'Curtains', 'Single', 'Cowlick', 'Cowlick tall',
        // Spiky
        'Spiked porcupine', 'Spiked liberty', 'Spiked liberty2', 'Spiked beehive', 'Spiked', 'Spiked2', 'Halfmessy',
        // Pigtails
        'Bunches', 'Pigtails', 'Pigtails bangs',
        // Bob
        'Bob', 'Lob', 'Bob side part', 'Relm Short',
        // Braids, ponytails, updos
        'Half up', 'Bangs bun', 'Short Topknot', 'Long Topknot', 'Ponytail', 'Ponytail2', 'High ponytail',
        'Braid', 'Braid2', 'Shoulderl', 'Shoulderr', 'Long tied', 'Relm w/Ponytail',
        // Long
        'Loose', 'Bangslong', 'Bangslong2', 'Long', 'Long messy', 'Long messy2', 'Curtains long', 'Wavy', 'Long center part', 'Long straight',
        // Very long
        'Princess', 'Sara', 'Long Bangs', 'Xlong', 'XLong Wavy', 'Relm XLong'
    ],
    hairColor: [
        'blonde', 'ash', 'sandy', 'platinum', 'strawberry', 'redhead', 'ginger', 'carrot', 'chestnut',
        'light_brown', 'dark_brown', 'black', 'raven', 'dark_gray', 'gray', 'white',
        'red', 'orange', 'gold', 'green', 'blue', 'navy', 'violet', 'purple', 'pink', 'rose'
    ],
    hairAddonStyle: [
        'none',
        'Left Braid', 'Right Braid',
        'Left XLong Bang', 'Right XLong Bang',
        'Left XLong Braid', 'Right XLong Braid',
        'Left Long Straight', 'Right Long Straight',
        'Left Long Wavy', 'Right Long Wavy',
        'Left XLong Wavy', 'Right XLong Wavy',
        'Left XLong Curly', 'Right XLong Curly',
        'Short Topknot', 'Long Topknot', 'Relm Topknot',
        'High Bun'
    ],
    hairAddonColor: ['red', 'blue', 'black', 'white', 'navy', 'gold', 'maroon'],
    eyesColor: ['blue', 'brown', 'green', 'pink', 'purple', 'red', 'yellow'],
    shirtStyle: ['none', 'longsleeve', 'shortsleeve', 'tunic', 'vest'],
    shirtColor: ['blue', 'bluegray', 'brown', 'charcoal', 'forest', 'gray', 'green', 'lavender', 'leather', 'maroon', 'navy', 'orange', 'pink', 'purple', 'red', 'rose', 'sky', 'slate', 'tan', 'teal', 'walnut', 'white', 'yellow'],
    pantsStyle: ['none', 'pants', 'shorts', 'skirts'],
    pantsColor: ['blue', 'bluegray', 'brown', 'charcoal', 'forest', 'gray', 'green', 'lavender', 'leather', 'maroon', 'navy', 'orange', 'pink', 'purple', 'red', 'rose', 'sky', 'slate', 'tan', 'teal', 'walnut', 'white', 'yellow'],
    shoesStyle: ['none', 'shoes', 'boots', 'sandals'],
    // Standardize Colors
    shoesColor: ['blue', 'bluegray', 'brown', 'charcoal', 'forest', 'gray', 'green', 'lavender', 'leather', 'maroon', 'navy', 'orange', 'pink', 'purple', 'red', 'rose', 'sky', 'slate', 'tan', 'teal', 'walnut', 'white', 'yellow'],
    hatStyle: [
        'none',
        'Hood', 'Sack Cloth Hood', 'Hijab',
        'Bandana', 'Kerchief',
        'Tied Headband', 'Thick Headband', 'Hair Tie'
    ],
    hatColor: ['blue', 'bluegray', 'brown', 'charcoal', 'forest', 'gray', 'green', 'lavender', 'leather', 'maroon', 'navy', 'orange', 'pink', 'purple', 'red', 'rose', 'sky', 'slate', 'tan', 'teal', 'walnut', 'white', 'yellow'],
    capeStyle: ['none', 'cape'],
    capeColor: ['blue', 'bluegray', 'brown', 'charcoal', 'forest', 'gray', 'green', 'lavender', 'leather', 'maroon', 'navy', 'orange', 'pink', 'purple', 'red', 'rose', 'sky', 'slate', 'tan', 'teal', 'walnut', 'white', 'yellow'],
    beardStyle: ['none', 'beard', 'mustache'],
    beardColor: ['black', 'blonde', 'brown', 'gray', 'red', 'white'],
    noseStyle: ['straight', 'big', 'button', 'large'],
    glovesStyle: ['none', 'cloth', 'fingerless'],
    glovesColor: ['blue', 'bluegray', 'brown', 'charcoal', 'forest', 'gray', 'green', 'lavender', 'leather', 'maroon', 'navy', 'orange', 'pink', 'purple', 'red', 'rose', 'sky', 'slate', 'tan', 'teal', 'walnut', 'white', 'yellow'],
    beltStyle: ['none', 'leather', 'rope', 'sash'],
    beltColor: ['blue', 'bluegray', 'brown', 'charcoal', 'forest', 'gray', 'green', 'lavender', 'leather', 'maroon', 'navy', 'orange', 'pink', 'purple', 'red', 'rose', 'sky', 'slate', 'tan', 'teal', 'walnut', 'white', 'yellow']
};

const ANIMATION_OPTIONS = ['idle', 'walk', 'run', 'slash', 'spellcast', 'thrust', 'shoot', 'hurt'];
const DIRECTION_OPTIONS = ['south', 'west', 'north', 'east'];


const HoloContainer: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({ children, style, ...props }) => (
    <div style={{
        background: 'rgba(0, 10, 20, 0.85)',
        border: '1px solid var(--color-cyber-blue)',
        boxShadow: '0 0 10px rgba(0, 243, 255, 0.2)',
        borderRadius: '4px',
        padding: '1rem',
        overflow: 'hidden',
        position: 'relative',
        ...style
    }} {...props}>
        <div style={{
            position: 'absolute',
            top: 0, left: 0, right: 0, height: '1px',
            background: 'linear-gradient(90deg, transparent, var(--color-cyber-blue), transparent)',
            opacity: 0.5
        }} />
        {children}
    </div>
);

const CyberButton = (props: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'secondary' }) => {
    const { variant, style, ...rest } = props;
    const isSecondary = variant === 'secondary';
    return (
        <button
            style={{
                background: isSecondary ? 'transparent' : 'rgba(0, 243, 255, 0.2)',
                border: '1px solid var(--color-cyber-blue)',
                color: 'var(--color-cyber-blue)',
                padding: '8px 16px',
                fontFamily: 'var(--font-cyber)',
                textTransform: 'uppercase',
                letterSpacing: '1px',
                cursor: 'pointer',
                transition: 'all 0.2s',
                fontSize: '0.9rem',
                ...style
            }}
            {...rest}
        />
    );
};

interface AppearanceStepProps {
    data: Partial<ICharacterData>;
    updateData: (data: Partial<ICharacterData>) => void;
}

export const AppearanceStep: React.FC<AppearanceStepProps> = ({ data, updateData }) => {
    // Ensure appearance exists or provide default
    const appearance = data.appearance || {
        bodyKey: 'male',
        skinColorKey: 'light',
        hairStyleKey: 'messy',
        hairColorKey: 'black',
        eyeColorKey: 'blue',
        shirtKey: 'tunic',
        shirtColorKey: 'white',
        pantsKey: 'pants',
        pantsColorKey: 'black',
        shoesKey: 'shoes',
        shoesColorKey: 'black'
    };
    const background = data.background;
    const canvasRef = useRef<HTMLCanvasElement>(null);

    // Initial Loadout based on Background (Run Once)
    useEffect(() => {
        // Only apply defaults if "naked" (optional check, but good for safety)
        if (appearance.shirtKey) return;

        let loadout: Partial<ICharacterAppearance> = {};

        switch (background) {
            case BackgroundType.NobleScion:
                loadout = {
                    shirtKey: 'longsleeve',
                    shirtColorKey: 'white',
                    pantsKey: 'pants',
                    pantsColorKey: 'black',
                    shoesKey: 'shoes',
                    shoesColorKey: 'black',
                    hairStyleKey: 'bob',
                    hatKey: 'none',
                    capeKey: 'cape',
                    capeColorKey: 'red' // Nobles get capes
                };
                break;
            // Map previous internal types to Schema types
            case BackgroundType.StreetUrchin:
                loadout = {
                    shirtKey: 'shortsleeve',
                    shirtColorKey: 'teal',
                    pantsKey: 'pants',
                    pantsColorKey: 'black',
                    hairStyleKey: 'shorthawk',
                    hatKey: 'bandana',
                    hatColorKey: 'black'
                };
                break;
            case BackgroundType.MilitaryFamily:
                loadout = {
                    shirtKey: 'longsleeve',
                    shirtColorKey: 'navy',
                    pantsKey: 'pants',
                    pantsColorKey: 'navy',
                    shoesKey: 'boots',
                    shoesColorKey: 'black',
                    hatKey: 'leather_cap',
                    hatColorKey: 'black'
                };
                break;
            case BackgroundType.Scholar:
                loadout = {
                    shirtKey: 'tunic',
                    shirtColorKey: 'maroon',
                    hairColorKey: 'grey',
                    pantsKey: 'skirts',
                    pantsColorKey: 'maroon',
                    hatKey: 'hood',
                    hatColorKey: 'maroon',
                    capeKey: 'cape',
                    capeColorKey: 'white' // Robes check out
                };
                break;
        }

        if (Object.keys(loadout).length > 0) {
            updateData({ ...data, appearance: { ...appearance, ...loadout } });
        }
    }, []);

    // Animation Loop
    useEffect(() => {
        if (!canvasRef.current || !appearance) return;

        const animKey = appearance.animationKey || 'idle';
        const animConfig = LPC_ANIMATIONS[animKey as keyof typeof LPC_ANIMATIONS] || LPC_ANIMATIONS['idle'];
        const frameCount = animConfig.frames;

        let animationFrameId: number;

        // Standard speed: ~100ms per frame
        const frameDuration = 100;

        const render = (time: number) => {
            const currentFrame = Math.floor(time / frameDuration) % frameCount;
            // Use non-null assertion because we checked canvasRef.current above
            if (canvasRef.current) {
                SpriteCompositor.compose(appearance, canvasRef.current, currentFrame);
            }
            animationFrameId = requestAnimationFrame(render);
        };

        animationFrameId = requestAnimationFrame(render);

        return () => {
            cancelAnimationFrame(animationFrameId);
        };
    }, [appearance]);

    const updateApp = (key: keyof ICharacterAppearance, value: string) => {
        updateData({ appearance: { ...appearance, [key]: value } });
    };

    const handleRandomize = () => {
        const r = (arr: string[]) => arr[Math.floor(Math.random() * arr.length)];
        updateData({
            appearance: {
                ...appearance,
                bodyKey: r(OPTIONS.body),
                skinColorKey: r(OPTIONS.skin),
                hairStyleKey: r(OPTIONS.hairStyle),
                hairColorKey: r(OPTIONS.hairColor),
                shirtKey: r(OPTIONS.shirtStyle),
                shirtColorKey: r(OPTIONS.shirtColor),
                pantsKey: r(OPTIONS.pantsStyle),
                pantsColorKey: r(OPTIONS.pantsColor),
                shoesKey: r(OPTIONS.shoesStyle),
                shoesColorKey: r(OPTIONS.shoesColor),
                beardKey: 'none',
                hatKey: 'none',
                capeKey: 'none'
            }
        });
    };

    const getFilteredOptions = (category: string[]) => {
        const currentBody = appearance.bodyKey || 'male';
        return category.filter(opt => {
            // 1. Check if option is gender-locked
            const isFemaleLocked = GENDER_RESTRICTIONS['female_only'].includes(opt);
            const isMaleLocked = GENDER_RESTRICTIONS['male_only'].includes(opt);

            if (currentBody === 'male' && isFemaleLocked) return false;
            if (currentBody === 'female' && isMaleLocked) return false;

            return true;
        });
    };

    const SelectRow = ({ label, value, options, onChange, colorValue, colorOptions, onColorChange }: {
        label: string,
        value: string,
        options: string[],
        onChange: (val: string) => void,
        colorValue?: string,
        colorOptions?: string[],
        onColorChange?: (val: string) => void
    }) => {
        const filtered = getFilteredOptions(options);

        // Auto-fix invalid selection
        useEffect(() => {
            if (value && value !== 'none' && !filtered.includes(value)) {
                onChange(filtered[0] || 'none');
            }
        }, [filtered, value]);

        return (
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '4px', background: 'rgba(0,0,0,0.3)', padding: '2px 8px', borderRadius: '4px', border: '1px solid rgba(0, 243, 255, 0.1)' }}>
                <span style={{ fontFamily: 'var(--font-cyber)', color: 'var(--color-cyber-blue)', textTransform: 'uppercase', fontSize: '0.7rem', width: '80px' }}>{label}</span>

                <div style={{ display: 'flex', gap: '4px', flex: 1 }}>
                    <select
                        value={value || 'none'}
                        onChange={(e) => onChange(e.target.value)}
                        style={{
                            flex: 1,
                            padding: '2px',
                            background: 'transparent',
                            color: 'var(--color-parchment)',
                            border: 'none',
                            fontFamily: 'monospace',
                            fontSize: '0.8rem',
                            outline: 'none',
                            cursor: 'pointer',
                            textAlign: 'right'
                        }}
                    >
                        {filtered.map(opt => (
                            <option key={opt} value={opt} style={{ background: '#000', color: 'var(--color-cyber-blue)' }}>
                                {opt}
                            </option>
                        ))}
                    </select>

                    {colorOptions && onColorChange && (
                        <select
                            value={colorValue || 'white'}
                            onChange={(e) => onColorChange(e.target.value)}
                            style={{
                                width: '20px',
                                height: '20px',
                                background: colorValue || 'gray',
                                color: 'transparent',
                                border: '1px solid #fff',
                                borderRadius: '2px',
                                cursor: 'pointer',
                                appearance: 'none',
                                WebkitAppearance: 'none'
                            }}
                            title={`Color: ${colorValue}`}
                        >
                            {colorOptions.map(c => <option key={c} value={c} style={{ background: c, color: 'black' }}>{c}</option>)}
                        </select>
                    )}
                </div>
            </div>
        );
    };

    return (
        <div style={{ display: 'grid', gridTemplateColumns: '300px 1fr 300px', gap: '1rem', height: '100%', paddingBottom: '1rem', overflow: 'hidden' }}>

            {/* LEFT COLUMN: Body & Head */}
            <HoloContainer style={{ overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '0.5rem', padding: '1rem' }}>
                <h4 style={{ color: 'var(--color-cyber-blue-dark)', borderBottom: '1px solid var(--color-cyber-blue-dark)', fontSize: '0.9rem', margin: '0 0 10px 0' }}>GENOME</h4>

                <SelectRow label="Gender" value={appearance.bodyKey} options={OPTIONS.body} onChange={(v) => updateApp('bodyKey', v)} colorValue={appearance.skinColorKey} colorOptions={OPTIONS.skin} onColorChange={(v) => updateApp('skinColorKey', v)} />
                <SelectRow label="Hair" value={appearance.hairStyleKey} options={OPTIONS.hairStyle} onChange={(v) => updateApp('hairStyleKey', v)} colorValue={appearance.hairColorKey} colorOptions={OPTIONS.hairColor} onColorChange={(v) => updateApp('hairColorKey', v)} />
                <SelectRow
                    label="Hair Extensions"
                    value={appearance.hairAddonKey || 'none'}
                    options={OPTIONS.hairAddonStyle}
                    onChange={(v) => updateApp('hairAddonKey', v)}
                    colorValue={appearance.hairAddonColorKey || 'red'}
                    colorOptions={OPTIONS.hairColor}
                    onColorChange={(v) => updateApp('hairAddonColorKey', v)}
                />
                <SelectRow label="Eyes" value={appearance.eyeColorKey} options={OPTIONS.eyesColor} onChange={(v) => updateApp('eyeColorKey', v)} />
                <SelectRow label="Eyebrows" value={appearance.eyebrowsKey || 'none'} options={['none', 'thick', 'thin']} onChange={(v) => updateApp('eyebrowsKey', v)} />
                <SelectRow label="Nose" value={appearance.noseKey || 'straight'} options={OPTIONS.noseStyle} onChange={(v) => updateApp('noseKey', v)} />
                <SelectRow label="Facial Hair" value={appearance.beardKey || 'none'} options={OPTIONS.beardStyle} onChange={(v) => updateApp('beardKey', v)} colorValue={appearance.beardColorKey} colorOptions={OPTIONS.beardColor} onColorChange={(v) => updateApp('beardColorKey', v)} />

                {/* Fixed/Placeholder Options to match Reference */}
                <SelectRow label="Ears" value="Human" options={['Human']} onChange={() => { }} />
            </HoloContainer>

            {/* CENTER COLUMN: Preview */}
            <HoloContainer style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(0,0,0,0.6)', border: '1px solid var(--color-cyber-blue)', position: 'relative' }}>
                <h3 style={{ position: 'absolute', top: '1rem', left: '1rem', margin: 0, fontFamily: 'var(--font-cyber)', color: 'var(--color-cyber-blue-dark)', textTransform: 'uppercase', fontSize: '1.2rem', opacity: 0.5 }}>Bio-Scan</h3>

                <canvas ref={canvasRef} width={600} height={600} style={{ height: '100%', width: '100%', objectFit: 'contain', imageRendering: 'pixelated', filter: 'drop-shadow(0 0 20px rgba(0, 243, 255, 0.2))' }} />

                <div style={{ position: 'absolute', bottom: '1rem', width: '90%', display: 'flex', gap: '1rem', zIndex: 10 }}>
                    <div style={{ flex: 1 }}><SelectRow label="Action" value={appearance.animationKey || 'idle'} options={ANIMATION_OPTIONS} onChange={(v) => updateApp('animationKey', v)} /></div>
                    <div style={{ flex: 1 }}><SelectRow label="Facing" value={appearance.directionKey || 'south'} options={DIRECTION_OPTIONS} onChange={(v) => updateApp('directionKey', v)} /></div>
                </div>
            </HoloContainer>

            {/* RIGHT COLUMN: Gear */}
            <HoloContainer style={{ overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '0.5rem', padding: '1rem' }}>
                <h4 style={{ color: 'var(--color-cyber-blue-dark)', borderBottom: '1px solid var(--color-cyber-blue-dark)', fontSize: '0.9rem', margin: '0 0 10px 0' }}>EQUIPMENT</h4>

                <SelectRow label="Head Accessories" value={appearance.hatKey || 'none'} options={OPTIONS.hatStyle} onChange={(v) => updateApp('hatKey', v)} colorValue={appearance.hatColorKey} colorOptions={OPTIONS.hatColor} onColorChange={(v) => updateApp('hatColorKey', v)} />
                <SelectRow label="Shirt" value={appearance.shirtKey} options={OPTIONS.shirtStyle} onChange={(v) => updateApp('shirtKey', v)} colorValue={appearance.shirtColorKey} colorOptions={OPTIONS.shirtColor} onColorChange={(v) => updateApp('shirtColorKey', v)} />
                <SelectRow label="Gloves" value={appearance.glovesKey || 'none'} options={OPTIONS.glovesStyle} onChange={(v) => updateApp('glovesKey', v)} colorValue={appearance.glovesColorKey} colorOptions={OPTIONS.glovesColor} onColorChange={(v) => updateApp('glovesColorKey', v)} />
                <SelectRow label="Belt" value={appearance.beltKey || 'none'} options={OPTIONS.beltStyle} onChange={(v) => updateApp('beltKey', v)} colorValue={appearance.beltColorKey} colorOptions={OPTIONS.beltColor} onColorChange={(v) => updateApp('beltColorKey', v)} />
                <SelectRow label="Pants" value={appearance.pantsKey} options={OPTIONS.pantsStyle} onChange={(v) => updateApp('pantsKey', v)} colorValue={appearance.pantsColorKey} colorOptions={OPTIONS.pantsColor} onColorChange={(v) => updateApp('pantsColorKey', v)} />
                <SelectRow label="Shoes" value={appearance.shoesKey} options={OPTIONS.shoesStyle} onChange={(v) => updateApp('shoesKey', v)} colorValue={appearance.shoesColorKey} colorOptions={OPTIONS.shoesColor} onColorChange={(v) => updateApp('shoesColorKey', v)} />
                <SelectRow label="Back" value={appearance.capeKey || 'none'} options={OPTIONS.capeStyle} onChange={(v) => updateApp('capeKey', v)} colorValue={appearance.capeColorKey} colorOptions={OPTIONS.capeColor} onColorChange={(v) => updateApp('capeColorKey', v)} />

                <div style={{ marginTop: '2rem', display: 'flex', justifyContent: 'center' }}>
                    <CyberButton onClick={handleRandomize} variant="secondary">🎲 Random</CyberButton>
                </div>
            </HoloContainer>
        </div>
    );
};
