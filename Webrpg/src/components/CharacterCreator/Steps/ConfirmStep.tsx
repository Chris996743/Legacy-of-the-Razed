import React, { useEffect, useRef } from 'react';
import type { ICharacterData } from '../../../schema';
import { SpriteCompositor } from '../../../utils/SpriteCompositor';

interface Props {
    data: Partial<ICharacterData>;
    updateData: (updates: Partial<ICharacterData>) => void;
}

export const ConfirmStep: React.FC<Props> = ({ data }) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        if (canvasRef.current && data.appearance) {
            SpriteCompositor.compose(data.appearance, canvasRef.current);
        }
    }, [data.appearance]);

    return (
        <div style={{ display: 'flex', gap: '2rem', height: '100%', alignItems: 'center' }}>
            <div style={{ width: '200px', height: '300px', border: '2px solid var(--color-gold-tarnished)', backgroundColor: '#222' }}>
                <canvas ref={canvasRef} width={832} height={1344} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
            </div>
            <div>
                <h2>{data.name}</h2>
                <p style={{ color: 'var(--color-gold-tarnished)' }}>{data.background}</p>
                <p>Are you sure you want to create this character?</p>
            </div>
        </div>
    );
};
