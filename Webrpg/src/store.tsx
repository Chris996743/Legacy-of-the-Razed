import React, { createContext, useContext, useState, type ReactNode } from 'react';
import type { ICharacterData } from './schema';
import type { User } from 'firebase/auth';

interface IGlobalState {
    currentUser: User | null;
    activeCharacter: ICharacterData | null;
    isLoading: boolean;
    setCurrentUser: (user: User | null) => void;
    setActiveCharacter: (char: ICharacterData | null) => void;
    setLoading: (loading: boolean) => void;
}

const GlobalContext = createContext<IGlobalState | undefined>(undefined);

export const GlobalProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [currentUser, setCurrentUser] = useState<User | null>(null);
    const [activeCharacter, setActiveCharacter] = useState<ICharacterData | null>(null);
    const [isLoading, setLoading] = useState<boolean>(false);

    return (
        <GlobalContext.Provider value={{
            currentUser,
            activeCharacter,
            isLoading,
            setCurrentUser,
            setActiveCharacter,
            setLoading
        }}>
            {children}
        </GlobalContext.Provider>
    );
};

export const useGlobalStore = () => {
    const context = useContext(GlobalContext);
    if (!context) {
        throw new Error('useGlobalStore must be used within a GlobalProvider');
    }
    return context;
};
