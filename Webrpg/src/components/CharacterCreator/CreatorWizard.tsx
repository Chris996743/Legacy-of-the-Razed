import React, { useState } from 'react';
import type { ICharacterData } from '../../schema';
import { BackgroundType } from '../../schema';
import { useNavigate } from 'react-router-dom';
import { HoloContainer } from '../ui/HoloContainer';
import { CyberButton } from '../ui/CyberButton';
import { IdentityStep } from './Steps/IdentityStep';
import { OriginStep } from './Steps/OriginStep';
import { AbilityStep } from './Steps/AbilityStep';
import { AppearanceStep } from './Steps/AppearanceStep';
import { ConfirmStep } from './Steps/ConfirmStep';

import { validateCharacterName } from '../../utils/nameValidator';

const STEPS = ['Identity', 'Origin', 'Ability', 'Appearance', 'Confirm'];

const INITIAL_DATA: Partial<ICharacterData> = {
    name: '',
    background: BackgroundType.OrphanNobody, // Default
    stats: { strength: 8, agility: 8, charisma: 8, deviantStrands: 5 },
    level: 1,
    experience: 0,
    money: 0,
    abilities: [],
    appearance: {
        bodyKey: 'male',
        skinColorKey: 'light',
        hairStyleKey: 'bangs',
        hairColorKey: 'black',
        eyeColorKey: 'blue',
        pantsKey: 'pants',
        pantsColorKey: 'teal', // Default
        shirtKey: 'longsleeve',
        shirtColorKey: 'white',
        shoesKey: 'shoes',
        shoesColorKey: 'black',
        beardKey: 'none',
        beardColorKey: 'black',
        hatKey: 'none',
        hatColorKey: 'black'
    }
};

const CreatorWizard: React.FC = () => {
    const [currentStep, setCurrentStep] = useState(0);
    const [charData, setCharData] = useState<Partial<ICharacterData>>(INITIAL_DATA);
    const navigate = useNavigate();

    // Derived State for Validation
    const nameError = validateCharacterName(charData.name || '');
    const isStepValid = () => {
        if (currentStep === 0) {
            return nameError === null;
        }
        if (currentStep === 2) {
            // Must select a path (Ability)
            return (charData.abilities && charData.abilities.length > 0);
        }
        return true;
    };

    const updateData = (updates: Partial<ICharacterData>) => {
        setCharData(prev => ({ ...prev, ...updates }));
    };

    const handleNext = () => {
        if (!isStepValid()) return;

        if (currentStep < STEPS.length - 1) {
            setCurrentStep(prev => prev + 1);
        } else {
            handleFinish();
        }
    };

    const handleBack = () => {
        if (currentStep > 0) {
            setCurrentStep(prev => prev - 1);
        }
    };

    const handleFinish = async () => {
        console.log("Saving character...", charData);
        // TODO: Save to Firebase
        navigate('/dashboard');
    };

    const renderStep = () => {
        switch (currentStep) {
            case 0: return <IdentityStep data={charData} updateData={updateData} error={nameError} />;
            case 1: return <OriginStep data={charData} updateData={updateData} />;
            case 2: return <AbilityStep data={charData} updateData={updateData} />;
            case 3: return <AppearanceStep data={charData} updateData={updateData} />;
            case 4: return <ConfirmStep data={charData} updateData={updateData} />;
            default: return null;
        }
    };

    return (
        <div className="starfield-bg" style={{
            height: '100vh',
            width: '100vw',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1rem',
            boxSizing: 'border-box'
        }}>
            <HoloContainer style={{
                width: '1600px',
                maxWidth: '98vw',
                height: '95vh',
                maxHeight: '95vh',
                display: 'flex',
                flexDirection: 'column',
                position: 'relative'
            }}>

                {/* Header / Stepper */}
                <div style={{ marginBottom: '1rem', paddingBottom: '0.5rem', borderBottom: '1px solid var(--color-cyber-blue-dark)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        {STEPS.map((step, index) => {
                            const isActive = index === currentStep;
                            const isCompleted = index < currentStep;

                            return (
                                <div key={step} style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '10px',
                                    opacity: isActive || isCompleted ? 1 : 0.4,
                                    color: isActive ? 'var(--color-cyber-blue)' : 'var(--color-cyber-text)'
                                }}>
                                    {/* Step Indicator Dot */}
                                    <div style={{
                                        width: '12px', height: '12px',
                                        backgroundColor: isActive || isCompleted ? 'var(--color-cyber-blue)' : 'transparent',
                                        border: '1px solid var(--color-cyber-blue)',
                                        transform: 'rotate(45deg)',
                                        boxShadow: isActive ? '0 0 10px var(--color-cyber-blue)' : 'none'
                                    }} />

                                    <span style={{
                                        fontFamily: 'var(--font-cyber)',
                                        fontSize: '0.9rem',
                                        letterSpacing: '1px',
                                        textTransform: 'uppercase'
                                    }}>
                                        {step}
                                    </span>

                                    {/* Connectivity Line (except last) */}
                                    {index < STEPS.length - 1 && (
                                        <div style={{ width: '50px', height: '1px', background: 'var(--color-cyber-blue-dark)', marginLeft: '10px' }} />
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Content Area */}
                <div style={{ flex: '1 1 auto', height: 0, overflowY: 'auto', padding: '1rem' }}>
                    {renderStep()}
                </div>

                {/* Footer / Navigation */}
                <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    marginTop: '1rem',
                    paddingTop: '0.5rem',
                    borderTop: '1px solid var(--color-cyber-blue-dark)',
                    alignItems: 'center'
                }}>
                    <CyberButton variant="secondary" onClick={() => navigate('/dashboard')}>
                        CANCEL
                    </CyberButton>

                    <div style={{ display: 'flex', gap: '1rem' }}>
                        <CyberButton
                            variant="secondary"
                            onClick={handleBack}
                            disabled={currentStep === 0}
                            style={{ opacity: currentStep === 0 ? 0.5 : 1 }}
                        >
                            BACK
                        </CyberButton>
                        <CyberButton variant="primary" onClick={handleNext} disabled={!isStepValid()}>
                            {currentStep === STEPS.length - 1 ? 'INITIALIZE' : 'NEXT >>'}
                        </CyberButton>
                    </div>
                </div>

            </HoloContainer>
        </div>
    );
};

export default CreatorWizard;
