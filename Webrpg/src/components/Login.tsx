import React, { useState } from 'react';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../firebase';
import { useGlobalStore } from '../store';
import { useNavigate } from 'react-router-dom';
import { HoloContainer } from './ui/HoloContainer';
import { CyberButton } from './ui/CyberButton';
// import { InputField } from './ui/InputField';

const Login: React.FC = () => {
    const [mode, setMode] = useState<'login' | 'signup'>('login');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { setCurrentUser, setLoading, isLoading } = useGlobalStore();
    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            let userCredential;
            if (mode === 'login') {
                userCredential = await signInWithEmailAndPassword(auth, email, password);
            } else {
                userCredential = await createUserWithEmailAndPassword(auth, email, password);
            }
            setCurrentUser(userCredential.user);
            navigate('/dashboard');
        } catch (error) {
            console.error("Auth failed", error);
            alert("Authentication failed: " + (error as Error).message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="cyber-grid-bg" style={{
            height: '100vh',
            width: '100vw',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
            overflow: 'hidden'
        }}>
            {/* Decorative Scanlines */}
            <div style={{
                position: 'absolute', top: 0, left: 0, width: '100%', height: '100%',
                background: 'linear-gradient(to bottom, rgba(255,255,255,0), rgba(255,255,255,0) 50%, rgba(0,0,0,0.1) 50%, rgba(0,0,0,0.1))',
                backgroundSize: '100% 4px',
                pointerEvents: 'none',
                zIndex: 1
            }} />

            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', zIndex: 2, gap: '2rem' }}>
                <h1 style={{
                    fontFamily: 'var(--font-header)',
                    color: 'var(--color-cyber-text)',
                    textShadow: '0 0 10px var(--color-cyber-blue), 0 0 20px var(--color-cyber-blue-dark)',
                    fontSize: '3rem',
                    margin: 0,
                    letterSpacing: '4px'
                }}>
                    LEGACY OF THE RAZED
                </h1>

                <HoloContainer title="SYSTEM ACCESS" style={{ width: '400px' }}>
                    <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '2rem', gap: '1rem' }}>
                        <CyberButton
                            variant={mode === 'login' ? 'primary' : 'secondary'}
                            onClick={() => setMode('login')}
                        >
                            Login
                        </CyberButton>
                        <CyberButton
                            variant={mode === 'signup' ? 'primary' : 'secondary'}
                            onClick={() => setMode('signup')}
                        >
                            Initialize
                        </CyberButton>
                    </div>

                    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

                        {/* Custom styled inputs override InputField for this theme */}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            <label style={{ fontFamily: 'var(--font-cyber)', color: 'var(--color-cyber-blue)', fontSize: '0.8rem' }}>NET ID (EMAIL)</label>
                            <input
                                type="email"
                                value={email}
                                onChange={e => setEmail(e.target.value)}
                                required
                                style={{
                                    backgroundColor: 'rgba(0, 243, 255, 0.05)',
                                    border: '1px solid var(--color-cyber-blue-dark)',
                                    color: 'var(--color-cyber-blue)',
                                    padding: '12px',
                                    fontFamily: 'monospace',
                                    outline: 'none',
                                    boxShadow: 'inset 0 0 5px rgba(0,0,0,0.5)'
                                }}
                            />
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            <label style={{ fontFamily: 'var(--font-cyber)', color: 'var(--color-cyber-blue)', fontSize: '0.8rem' }}>ACCESS CODE</label>
                            <input
                                type="password"
                                value={password}
                                onChange={e => setPassword(e.target.value)}
                                required
                                style={{
                                    backgroundColor: 'rgba(0, 243, 255, 0.05)',
                                    border: '1px solid var(--color-cyber-blue-dark)',
                                    color: 'var(--color-cyber-blue)',
                                    padding: '12px',
                                    fontFamily: 'monospace',
                                    outline: 'none',
                                    boxShadow: 'inset 0 0 5px rgba(0,0,0,0.5)'
                                }}
                            />
                        </div>


                        <CyberButton type="submit" variant="primary" style={{ marginTop: '1rem', width: '100%', fontSize: '1.1rem' }}>
                            {isLoading ? 'Pinging Server...' : (mode === 'login' ? 'CONNECT' : 'REGISTER IDENTITY')}
                        </CyberButton>

                        {mode === 'login' && (
                            <div style={{ textAlign: 'center', marginTop: '1rem' }}>
                                <a href="#" style={{ color: 'var(--color-cyber-blue-dark)', fontFamily: 'var(--font-cyber)', fontSize: '0.7rem', textDecoration: 'none' }}>
                                    [ RESET CREDENTIALS ]
                                </a>
                            </div>
                        )}
                    </form>
                </HoloContainer>
            </div>
        </div>
    );
};

export default Login;
