export const LPC_Z_INDICES: Record<string, number> = {
    'shadow': 0,
    'body': 10,
    'eyes': 12,
    'wound': 15,
    'pants': 20,
    'skirt': 20,
    'vest': 25,
    'tunic': 25,
    'shirt': 20,
    'shoes': 30, // Over pants
    'boots': 30,
    'cape': 5,   // Behind body (Usually)
    'beard': 35,
    'mustache': 36,
    'gloves': 32,
    'belt': 33,
    'nose': 35,
    'hair': 40,
    'hair_addon': 41,
    'ears': 42,
    'hat': 100,
    'helmet': 100,
    'hood': 100,
    'bandana': 100,
    'weapon': 50,
    'shield': 51,
    'quiver': 45,
};

export const LPC_DIRECTIONS = {
    'north': 0, // Back
    'west': 1,  // Left
    'south': 2, // Front
    'east': 3   // Right
} as const;

export type LPCDirection = keyof typeof LPC_DIRECTIONS;

export const LPC_ANIMATIONS = {
    'idle': { folder: 'idle', rows: 4, frames: 1, loop: true },
    'walk': { folder: 'walk', rows: 4, frames: 9, loop: true },
    'run': { folder: 'run', rows: 4, frames: 9, loop: true },
    'slash': { folder: 'slash', rows: 4, frames: 6, loop: false },
    'thrust': { folder: 'thrust', rows: 4, frames: 8, loop: false },
    'spellcast': { folder: 'spellcast', rows: 4, frames: 7, loop: false },
    'shoot': { folder: 'shoot', rows: 4, frames: 13, loop: false },
    'hurt': { folder: 'hurt', rows: 4, frames: 6, loop: false },
    'jump': { folder: 'jump', rows: 4, frames: 6, loop: false },
    'sit': { folder: 'sit', rows: 4, frames: 6, loop: false },
};

export const GENDER_RESTRICTIONS: Record<string, string[]> = {
    // Items exclusive to 'female' body
    'female_only': ['blouse', 'tunic', 'skirt', 'dress'],
    // Items exclusive to 'male' body
    'male_only': ['beard', 'mustache'],
};

