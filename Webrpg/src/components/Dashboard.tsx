import React, { useEffect, useState } from 'react';
import { useGlobalStore } from '../store';
import { useNavigate } from 'react-router-dom';
// import { collection, query, where, getDocs } from 'firebase/firestore';
// import { db } from '../firebase';
import type { ICharacterData } from '../schema';
import { CharacterCard, EmptyCharacterSlot } from './CharacterCard';
import { CyberButton } from './ui/CyberButton';

const Dashboard: React.FC = () => {
    const { currentUser, setActiveCharacter } = useGlobalStore();
    const [characters, setCharacters] = useState<ICharacterData[]>([]);
    const navigate = useNavigate();

    useEffect(() => {
        // Mock fetching of characters
        const mockChars: ICharacterData[] = [
            // Uncomment to test
            // { userId: '1', id: 'c1', name: 'Kaelthas', level: 5, background: 'noble_scion', stats: { strength: 10, agility: 10, intelligence: 10, charisma: 10, constitution: 10, wisdom: 10 }, appearance: { bodyKey: 'body_human_male', hairStyleKey: 'hair_short_male', skinColorKey: 'light' } }
        ];
        setCharacters(mockChars);
    }, [currentUser]);

    const handlePlay = (char: ICharacterData) => {
        setActiveCharacter(char);
        navigate('/game');
    };

    const handleCreate = () => {
        navigate('/create');
    };

    const handleLogout = () => {
        // auth.signOut();
        navigate('/');
    };

    return (
        <div className="starfield-bg" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
            {/* SYSTEM HEADER */}
            <div style={{
                height: '80px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '0 2rem',
                zIndex: 10
            }}>
                {/* Empty left side balancer or Title */}
                <div></div>
                <CyberButton variant="secondary" onClick={handleLogout} style={{ fontSize: '0.8rem', padding: '8px 20px' }}>
                    Back
                </CyberButton>
            </div>

            {/* MAIN CONTENT AREA with Centered Flex Layout */}
            <div style={{ flex: 1, padding: '2rem', overflowY: 'auto' }}>
                <div style={{ maxWidth: '1600px', margin: '0 auto' }}>

                    <h2 style={{
                        textAlign: 'center',
                        fontFamily: 'var(--font-cyber)',
                        color: 'var(--color-cyber-blue)',
                        marginBottom: '3rem',
                        fontSize: '2.5rem',
                        textShadow: '0 0 10px var(--color-cyber-blue-dark)',
                        textTransform: 'uppercase',
                        letterSpacing: '2px'
                    }}>
                        Character Selection Menu
                    </h2>

                    <div style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        gap: '3rem',
                        justifyContent: 'center'
                    }}>
                        {/* 5-Slot Logic: Always render 5 items */}
                        {[...Array(5)].map((_, index) => {
                            const char = characters[index];
                            return (
                                <div key={index} style={{ width: '100%', maxWidth: '550px', minWidth: '400px', margin: '0 10px' }}>
                                    {char ? (
                                        <CharacterCard character={char} onPlay={handlePlay} />
                                    ) : (
                                        <EmptyCharacterSlot onClick={handleCreate} />
                                    )}
                                </div>
                            );
                        })}
                    </div>

                </div>
            </div>
        </div>
    );
};

export default Dashboard;
