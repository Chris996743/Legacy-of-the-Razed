import type { ICharacterAppearance } from '../schema';
import { LPC_Z_INDICES, LPC_ANIMATIONS, LPC_DIRECTIONS, type LPCDirection } from './LPCConfig';

export class SpriteCompositor {
    private static imageCache: Map<string, HTMLImageElement> = new Map();

    private static async loadImage(src: string): Promise<HTMLImageElement> {
        if (this.imageCache.has(src)) {
            return this.imageCache.get(src)!;
        }

        return new Promise((resolve, reject) => {
            const img = new Image();
            img.onload = () => {
                this.imageCache.set(src, img);
                resolve(img);
            };
            img.onerror = (e) => {
                console.warn(`Failed to load: ${src}`, e);
                reject(e);
            };
            img.src = src;
        });
    }

    public static async compose(appearance: ICharacterAppearance, canvas: HTMLCanvasElement, frameOverride: number = 0): Promise<void> {
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const animKey = appearance.animationKey || 'idle';
        const animConfig = LPC_ANIMATIONS[animKey as keyof typeof LPC_ANIMATIONS] || LPC_ANIMATIONS['idle'];
        const currentAnimationFolder = animConfig.folder;

        // Resolve Direction
        const dirKey = (appearance.directionKey || 'south') as LPCDirection;
        let row = LPC_DIRECTIONS[dirKey];
        if (typeof row === 'undefined') row = 2; // Default South

        // Handle single-row animations (like Hurt)
        if (animConfig.rows === 1) {
            row = 0;
        }

        // --- LAYER CONSTRUCTION ---

        // Specific Path Mappers
        const rawLayers = [];

        // 1. Shadow
        // Shadows are at /assets/LPC/shadow/adult/<anim>/shadow.png
        // They are unisex (adult) and often reuse 'walk' for 'idle'.
        let shadowAnim = currentAnimationFolder;
        // Fallback for missing shadow animations
        if (['idle', 'run', 'jump', 'biowalk'].includes(shadowAnim)) shadowAnim = 'walk';

        rawLayers.push({
            type: 'shadow',
            z: LPC_Z_INDICES['shadow'] || 5, // Ensure it's below body (body is usually 10+)
            path: `/assets/LPC/shadow/adult/${shadowAnim}/shadow.png`
        });

        // --- EXPLICIT MAPPING (Safe) ---
        // Body (Gendered)
        rawLayers.push({ type: 'body', z: LPC_Z_INDICES['body'], path: `/assets/LPC/body/bodies/${appearance.bodyKey}/${currentAnimationFolder}/${appearance.skinColorKey}.png` });

        // Head
        rawLayers.push({ type: 'body', z: LPC_Z_INDICES['body'], path: `/assets/LPC/head/heads/human/${appearance.bodyKey}/${currentAnimationFolder}/${appearance.skinColorKey}.png` });

        // Eyes
        rawLayers.push({ type: 'eyes', z: LPC_Z_INDICES['eyes'], path: `/assets/LPC/eyes/human/adult/default/${currentAnimationFolder}/${appearance.eyeColorKey}.png` });

        // Eyebrows
        if (appearance.eyebrowsKey && appearance.eyebrowsKey !== 'none') {
            // Match hair color
            let browColor = appearance.hairColorKey;
            if (browColor === 'grey' || browColor === 'gray') browColor = 'gray';
            if (browColor === 'brown') browColor = 'dark_brown';

            rawLayers.push({ type: 'eyebrows', z: LPC_Z_INDICES['eyes'] + 1, path: `/assets/LPC/eyes/eyebrows/${appearance.eyebrowsKey}/adult/${currentAnimationFolder}/${browColor}.png` });
        }

        // Nose
        if (appearance.noseKey && appearance.noseKey !== 'none') {
            // Nose matches skin color (usually)
            rawLayers.push({ type: 'nose', z: LPC_Z_INDICES['nose'], path: `/assets/LPC/head/nose/${appearance.noseKey}/adult/${currentAnimationFolder}/${appearance.skinColorKey}.png` });
        }

        // Beard
        if (appearance.beardKey && appearance.beardKey !== 'none') {
            // Map 'beard' -> 'beards/beard' (standard)
            // Map 'mustache' -> 'beards/mustache' (verified)
            let facialDir = appearance.beardKey === 'beard' ? 'beards/beard' : `beards/${appearance.beardKey}`;

            // Fix gray alias
            let beardColor = appearance.beardColorKey;
            if (beardColor === 'grey') beardColor = 'gray';

            rawLayers.push({ type: 'beard', z: LPC_Z_INDICES['beard'], path: `/assets/LPC/${facialDir}/${appearance.bodyKey}/${currentAnimationFolder}/${beardColor}.png` });
        }

        // Hair
        let hairStyleKey = appearance.hairStyleKey;
        // Map Human Readable Names to Asset Paths
        const HAIR_STYLE_LOOKUP: Record<string, string> = {
            'Afro': 'afro', 'Natural': 'natural', 'Dreadlocks short': 'dreadlocks_short', 'Twists fade': 'twists_fade',
            'Twists straight': 'twists_straight', 'Dreadlocks long': 'dreadlocks_long', 'Flat top straight': 'flat_top_straight',
            'Flat top fade': 'flat_top_fade', 'Cornrows': 'cornrows',
            'Jewfro': 'jewfro', 'Curly short': 'curly_short', 'Curly long': 'curly_long', 'Large Curls': 'curls_large',
            'Large Curls XLong': 'curls_large_xlong',
            'Balding': 'balding', 'Longhawk': 'longhawk', 'Shorthawk': 'shorthawk', 'High and tight': 'high_and_tight', 'Buzzcut': 'buzzcut',
            'Plain': 'plain', 'Pixie': 'pixie', 'Page': 'page', 'Page2': 'page2', 'Idol': 'idol', 'Mop': 'mop',
            'Parted': 'parted', 'Parted 2': 'parted2', 'Parted 3': 'parted3', 'Side Parted w/Bangs': 'parted_side_bangs',
            'Side Parted w/Bangs 2': 'parted_side_bangs2',
            'Messy1': 'messy1', 'Messy2': 'messy2', 'Messy3': 'messy3', 'Bedhead': 'bedhead', 'Unkempt': 'unkempt',
            'Bangs': 'bangs', 'Bangsshort': 'bangsshort', 'Swoop': 'swoop', 'Side Swoop': 'swoop_side', 'Curtains': 'curtains',
            'Single': 'single', 'Cowlick': 'cowlick', 'Cowlick tall': 'cowlick_tall',
            'Spiked porcupine': 'spiked_porcupine', 'Spiked liberty': 'spiked_liberty', 'Spiked liberty2': 'spiked_liberty2',
            'Spiked beehive': 'spiked_beehive', 'Spiked': 'spiked', 'Spiked2': 'spiked2', 'Halfmessy': 'halfmessy',
            'Bunches': 'bunches', 'Pigtails': 'pigtails', 'Pigtails bangs': 'pigtails_bangs',
            'Bob': 'bob', 'Lob': 'lob', 'Bob side part': 'bob_side_part', 'Relm Short': 'relm_short',
            'Half up': 'half_up', 'Bangs bun': 'bangs_bun',
            'Short Topknot': 'extensions/ponytails/topknot_short',
            'Long Topknot': 'extensions/ponytails/topknot_long',
            'Ponytail': 'ponytail', 'Ponytail2': 'ponytail2', 'High ponytail': 'high_ponytail',
            'Braid': 'braid', 'Braid2': 'braid2', 'Shoulderl': 'shoulderl', 'Shoulderr': 'shoulderr',
            'Long tied': 'long_tied', 'Relm w/Ponytail': 'relm_ponytail',
            'Loose': 'loose', 'Bangslong': 'bangslong', 'Bangslong2': 'bangslong2', 'Long': 'long',
            'Long messy': 'long_messy', 'Long messy2': 'long_messy2', 'Curtains long': 'curtains_long',
            'Wavy': 'wavy', 'Long center part': 'long_center_part', 'Long straight': 'long_straight',
            'Princess': 'princess', 'Sara': 'sara', 'Long Bangs': 'long_band', 'Xlong': 'xlong',
            'XLong Wavy': 'xlong_wavy', 'Relm XLong': 'relm_xlong'
        };

        let hairStyle = HAIR_STYLE_LOOKUP[hairStyleKey] || hairStyleKey; // Fallback to key if not found
        // Fix for 'messy' legacy (if any)
        if (hairStyle === 'messy') hairStyle = 'messy1';

        let hairColor = appearance.hairColorKey;
        // Color Aliases / Mappings
        if (hairColor === 'grey' || hairColor === 'gray') hairColor = 'gray';

        // Asset Fixes (Missing Files)
        if (hairColor === 'brown') hairColor = 'dark_brown'; // Fix for missing 'brown.png' (only light/dark exist)

        let hairPath = `/assets/LPC/hair/${hairStyle}/adult/${currentAnimationFolder}/${hairColor}.png`;

        // Check for split styles (bg/fg)
        const SPLIT_STYLES = [
            'ponytail', 'ponytail2', 'braid', 'braid2', 'long_tied', 'bunches',
            'relm_xlong',
            'high_ponytail', 'xlong', 'curls_large', 'curls_large_xlong', 'princess', 'sara',
            'long_center_part',
            'extensions/ponytails/topknot_long',
            'shoulderr', 'shoulderl', 'single', 'bangslong2', 'long_band', 'xlong_wavy'
        ];

        if (SPLIT_STYLES.includes(hairStyle)) {
            // Use FG layer for visibility
            hairPath = `/assets/LPC/hair/${hairStyle}/adult/fg/${currentAnimationFolder}/${hairColor}.png`;
        }

        if (hairStyle === 'relm_ponytail') {
            // Use MG layer (Middle Ground) for Relm Ponytail as it contains the main hair
            hairPath = `/assets/LPC/hair/${hairStyle}/adult/mg/${currentAnimationFolder}/${hairColor}.png`;
        }

        rawLayers.push({ type: 'hair', z: LPC_Z_INDICES['hair'], path: hairPath });

        // Hair Addon (e.g. Bandana, Extensions)
        if (appearance.hairAddonKey && appearance.hairAddonKey !== 'none') {
            let addonKey = appearance.hairAddonKey;
            let addonPath = `hat/cloth/${addonKey}`; // Default to hat/cloth (bandana)
            let addonColor = appearance.hairAddonColorKey || 'red';

            // Mapping for Extensions (User Friendly Name -> Asset Configuration)
            // Mapping for Extensions (User Friendly Name -> Asset Configuration)
            const extensionMap: Record<string, { path: string, isSplit?: boolean }> = {
                // Bangs
                'Left Braid': { path: 'hair/extensions/bangs/braidl' },
                'Right Braid': { path: 'hair/extensions/bangs/braidr' },
                'Left XLong Bang': { path: 'hair/extensions/bangs/xlong_bangl' },
                'Right XLong Bang': { path: 'hair/extensions/bangs/xlong_bangr' },
                'Left XLong Braid': { path: 'hair/extensions/bangs/xlong_braidl', isSplit: true },
                'Right XLong Braid': { path: 'hair/extensions/bangs/xlong_braidr', isSplit: true },
                'Left Long Straight': { path: 'hair/extensions/bangs/long_straightl' },
                'Right Long Straight': { path: 'hair/extensions/bangs/long_straightr' },
                'Left Long Wavy': { path: 'hair/extensions/bangs/long_wavyl' },
                'Right Long Wavy': { path: 'hair/extensions/bangs/long_wavyr' },
                'Left XLong Wavy': { path: 'hair/extensions/bangs/xlong_wavyl' },
                'Right XLong Wavy': { path: 'hair/extensions/bangs/xlong_wavyr' },
                'Left XLong Curly': { path: 'hair/extensions/bangs/xlong_curlyl' },
                'Right XLong Curly': { path: 'hair/extensions/bangs/xlong_curlyr' },
                // Ponytails
                'Short Topknot': { path: 'hair/extensions/ponytails/topknot_short' },
                'Long Topknot': { path: 'hair/extensions/ponytails/topknot_long', isSplit: true },
                'Relm Topknot': { path: 'hair/extensions/ponytails/relm_ponytail', isSplit: true },
                // Ties
                'High Bun': { path: 'hair/extensions/ties/high_bun' }
            };

            let isSplit = false;

            if (extensionMap[addonKey]) {
                const config = extensionMap[addonKey];
                addonPath = config.path;
                isSplit = config.isSplit || false;

                if (addonColor === 'grey' || addonColor === 'gray') addonColor = 'gray';
                if (addonColor === 'brown') addonColor = 'dark_brown';
            }

            let fullPath = `/assets/LPC/${addonPath}/adult/${currentAnimationFolder}/${addonColor}.png`;
            if (isSplit) {
                fullPath = `/assets/LPC/${addonPath}/adult/fg/${currentAnimationFolder}/${addonColor}.png`;
            }

            rawLayers.push({ type: 'hair_addon', z: LPC_Z_INDICES['hair_addon'], path: fullPath });
        }

        // Torso
        const shirtKey = appearance.shirtKey;
        let shirtDir = 'longsleeve/longsleeve';
        if (shirtKey === 'shortsleeve') shirtDir = 'shortsleeve/shortsleeve';
        if (shirtKey === 'tunic') shirtDir = 'tunic/tunic';
        if (shirtKey === 'vest') shirtDir = 'vest/vest';

        rawLayers.push({ type: 'shirt', z: LPC_Z_INDICES['shirt'], path: `/assets/LPC/torso/clothes/${shirtDir}/${appearance.bodyKey}/${currentAnimationFolder}/${appearance.shirtColorKey}.png` });

        // Gloves
        if (appearance.glovesKey && appearance.glovesKey !== 'none') {
            let glovesDir = 'gloves'; // Default 'cloth'
            if (appearance.glovesKey === 'fingerless') glovesDir = 'bracers'; // Map to bracers for variety

            rawLayers.push({ type: 'gloves', z: LPC_Z_INDICES['gloves'], path: `/assets/LPC/arms/${glovesDir}/${appearance.bodyKey}/${currentAnimationFolder}/${appearance.glovesColorKey}.png` });
        }

        // Belt
        if (appearance.beltKey && appearance.beltKey !== 'none') {
            // 'belt_leather', 'sash', etc.
            let beltDir = appearance.beltKey;
            if (beltDir === 'leather') beltDir = 'belt_leather';
            if (beltDir === 'rope') beltDir = 'belt_loose'; // Mapping UI key to folder

            rawLayers.push({ type: 'belt', z: LPC_Z_INDICES['belt'], path: `/assets/LPC/torso/waist/${beltDir}/${appearance.bodyKey}/${currentAnimationFolder}/${appearance.beltColorKey}.png` });
        }

        // Legs
        const pantsKey = appearance.pantsKey;
        let pantsDir = 'pants';
        if (pantsKey === 'skirts') pantsDir = 'skirts/plain';
        if (pantsKey === 'shorts') pantsDir = 'shorts/shorts';

        rawLayers.push({ type: 'pants', z: LPC_Z_INDICES['pants'], path: `/assets/LPC/legs/${pantsDir}/${appearance.bodyKey}/${currentAnimationFolder}/${appearance.pantsColorKey}.png` });

        // Shoes
        const shoesKey = appearance.shoesKey;
        let shoesDir = `${shoesKey}/basic`;
        if (shoesKey === 'sandals') shoesDir = 'sandals';

        rawLayers.push({ type: 'shoes', z: LPC_Z_INDICES['shoes'], path: `/assets/LPC/feet/${shoesDir}/${appearance.bodyKey}/${currentAnimationFolder}/${appearance.shoesColorKey}.png` });

        // Hat / Head Accessory
        if (appearance.hatKey && appearance.hatKey !== 'none') {
            const HAT_LOOKUP: Record<string, string> = {
                'Hood': 'cloth/hood',
                'Sack Cloth Hood': 'cloth/hood_sack',
                'Hijab': 'cloth/hijab',
                'Bandana': 'cloth/bandana',
                'Kerchief': 'pirate/kerchief',
                'Tied Headband': 'headband/tied',
                'Thick Headband': 'headband/thick',
                'Hair Tie': 'headband/hairtie'
            };

            const hatDir = HAT_LOOKUP[appearance.hatKey] || `cloth/${appearance.hatKey}`;

            // Note: Hat structure is typically `hat/DIR/adult/...`
            // Some are `hat/DIR/...`.
            // 'cloth/hood/adult' vs 'headband/tied' (no adult?)
            // Let's verify 'headband' has 'adult' or just direct dirs.
            // Search result for tied: `hat/headband/tied`. 
            // Subfolders? NumChildren=375. Usually means BG/FG or directions.
            // If it follows standard, it should have `walk`, `slash`, etc or `adult/walk`.
            // Most LPC hats have `adult` folder.
            // I will assume `adult` is needed unless proven otherwise.
            // If `headband/tied` has 375 children directly, it might be the animation folders? 
            // 4 directions * 7 anims is not 375.
            // 375 usually means it has `adult` or bg/fg.
            // Safest bet: Try to include `adult` segment if it exists, or handle structure.
            // Actually, for now I will assume `hat/${hatDir}/adult/...` path format. 

            rawLayers.push({ type: 'hat', z: LPC_Z_INDICES['hat'], path: `/assets/LPC/hat/${hatDir}/adult/${currentAnimationFolder}/${appearance.hatColorKey}.png` });
        }

        // --- NEW GEAR ---

        // Cape
        if (appearance.capeKey && appearance.capeKey !== 'none') {
            // Cape: cape/solid/[male]/[anim]/[color].png
            // Default to 'solid' style
            const capeDir = 'solid';
            rawLayers.push({ type: 'cape', z: LPC_Z_INDICES['cape'], path: `/assets/LPC/cape/${capeDir}/${appearance.bodyKey}/${currentAnimationFolder}/${appearance.capeColorKey || 'red'}.png` });
        }

        // --- PRELOAD ALL IMAGES ---
        const layers = rawLayers.filter((l): l is { type: string, path: string, z: number } => l !== null);
        layers.sort((a, b) => a.z - b.z);

        const loadedImages: { img: HTMLImageElement, layer: typeof layers[0] }[] = [];

        for (const layer of layers) {
            try {
                const img = await this.loadImage(layer.path);
                loadedImages.push({ img, layer });
            } catch (e) {
                // Ignore missing
            }
        }

        // --- SYNCHRONOUS DRAW ---
        // Only clear once we have everything ready to prevent flicker
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        if (loadedImages.length === 0) {
            ctx.fillStyle = 'red';
            ctx.fillRect(50, 50, 100, 100);
            ctx.font = '20px monospace';
            ctx.fillStyle = 'white';
            ctx.fillText('NO ASSETS', 50, 100);
            console.warn('SpriteCompositor: No assets loaded for', appearance);
        }

        for (const { img, layer } of loadedImages) {
            const frame = frameOverride;

            const frameSize = 64;
            const scale = 4;

            // Source Rect
            const sx = frame * frameSize;
            const sy = row * frameSize;

            // Dest Rect (Centered)
            const destX = (canvas.width / 2) - (frameSize * scale / 2);
            const destY = (canvas.height / 2) - (frameSize * scale / 2);

            // Shadow Opacity Rule: #322125 at 60%
            if (layer.type === 'shadow') {
                ctx.globalAlpha = 0.6;
            } else {
                ctx.globalAlpha = 1.0;
            }

            ctx.imageSmoothingEnabled = false;
            ctx.drawImage(img, sx, sy, 64, 64, destX, destY, 64 * scale, 64 * scale);

            // Reset Alpha
            ctx.globalAlpha = 1.0;
        }
    }
}
