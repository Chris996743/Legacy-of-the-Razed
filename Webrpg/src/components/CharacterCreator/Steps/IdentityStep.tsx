import React from 'react';
import type { ICharacterData } from '../../../schema';
import { CyberInput } from '../../ui/CyberInput';

interface Props {
    data: Partial<ICharacterData>;
    updateData: (updates: Partial<ICharacterData>) => void;
    error?: string | null;
}

export const IdentityStep: React.FC<Props> = ({ data, updateData, error }) => {
    return (
        <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            height: '100%'
        }}>
            <h2 style={{
                marginBottom: '3rem',
                fontFamily: 'var(--font-cyber)',
                color: 'var(--color-cyber-text)',
                textTransform: 'uppercase',
                letterSpacing: '4px',
                textShadow: '0 0 10px var(--color-cyber-blue-dark)'
            }}>
                Identity Initialization
            </h2>

            <div style={{ width: '100%', maxWidth: '500px' }}>
                <CyberInput
                    label="Subject Designation (Name)"
                    value={data.name || ''}
                    onChange={(e) => updateData({ name: e.target.value })}
                    placeholder="ENTER DESIGNATION..."
                    autoFocus
                    error={error || undefined}
                />

                <div style={{
                    color: 'var(--color-cyber-blue)',
                    fontSize: '0.8rem',
                    marginTop: '0.5rem',
                    fontFamily: 'var(--font-cyber)',
                    opacity: 0.7,
                    borderLeft: '2px solid var(--color-cyber-blue)',
                    paddingLeft: '1rem'
                }}>
                    PROTOCOL: Designation must be between 3 and 20 characters. Unique identifier required for neural link.
                </div>
            </div>
        </div>
    );
};
