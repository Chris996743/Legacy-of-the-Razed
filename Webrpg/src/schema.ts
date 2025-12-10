export interface ICharacterAppearance {
    bodyKey: string; // 'male', 'female', 'skeleton'
    skinColorKey: string; // 'light', 'dark', 'tanned'
    hairStyleKey: string; // 'messy', 'bangs'
    hairColorKey: string; // 'black', 'blonde'
    eyeColorKey: string; // 'blue', 'red'
    shirtKey: string; // 'longsleeve', 'tunic'
    shirtColorKey: string; // 'white', 'teal'
    pantsKey: string; // 'pants', 'skirt'
    pantsColorKey: string; // 'white', 'teal'
    shoesKey: string; // 'boots', 'shoes'
    shoesColorKey: string; // 'black', 'brown'
    beardKey?: string; // 'beard', 'mustache', 'none'
    beardColorKey?: string;
    hatKey?: string; // 'helmet', 'hood', 'none'
    hatColorKey?: string;
    eyebrowsKey?: string; // 'none', 'thick', 'thin'

    // Gear / Combat
    weaponKey?: string; // 'longsword', 'bow', 'none'
    shieldKey?: string; // 'buckler', 'none'
    capeKey?: string; // 'cape', 'none'
    capeColorKey?: string;

    // New Additions
    noseKey?: string; // 'big', 'button'
    glovesKey?: string;
    glovesColorKey?: string;
    beltKey?: string;
    beltColorKey?: string;
    hairAddonKey?: string; // 'bandana'
    hairAddonColorKey?: string;

    // State
    animationKey?: string; // 'idle', 'walk', 'slash'
    directionKey?: string; // 'south', 'north', 'east', 'west'
}

export const BackgroundType = {
    MilitaryFamily: "MilitaryFamily",
    OrphanNobody: "OrphanNobody",
    NobleScion: "NobleScion",
    StreetUrchin: "StreetUrchin",
    Scholar: "Scholar"
} as const;

export type BackgroundType = typeof BackgroundType[keyof typeof BackgroundType];

export interface IStats {
    strength: number;
    agility: number;
    charisma: number;
    deviantStrands: number;
}

export interface ICharacterData {
    id?: string;
    userId: string;
    name: string;
    appearance: ICharacterAppearance;
    background: BackgroundType;
    stats: IStats;
    level: number;
    experience: number;
    money: number;
    abilities: string[];
}
