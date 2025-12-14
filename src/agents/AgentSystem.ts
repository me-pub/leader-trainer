// AI Agent System - Generate agents based on alignment spectrum

import type { Agent, Alignment } from '../types';

// Alignment definitions with colors matching Tailwind config
const alignmentData: Record<Alignment, { color: string; description: string }> = {
    'lawful-good': {
        color: 'emerald',
        description: 'Follows rules and does the right thing'
    },
    'neutral-good': {
        color: 'blue',
        description: 'Does what\'s right without strict adherence to rules'
    },
    'chaotic-good': {
        color: 'amber',
        description: 'Values freedom while helping others'
    },
    'lawful-neutral': {
        color: 'indigo',
        description: 'Follows rules regardless of outcome'
    },
    'true-neutral': {
        color: 'slate',
        description: 'Maintains balance, purely objective'
    },
    'chaotic-neutral': {
        color: 'yellow',
        description: 'Follows personal whims above all'
    },
    'lawful-evil': {
        color: 'purple',
        description: 'Uses rules and systems for self-benefit'
    },
    'neutral-evil': {
        color: 'red',
        description: 'Pursues self-interest without compunction'
    },
    'chaotic-evil': {
        color: 'gray',
        description: 'Destructive self-interest without limits'
    },
};

// Agent name pools
const firstNames = [
    'Marcus', 'Elena', 'David', 'Sarah', 'James', 'Priya', 'Michael', 'Yuki',
    'Alexander', 'Zara', 'Chen', 'Olga', 'Raj', 'Ingrid', 'Omar', 'Kenji'
];

const roles = [
    'Risk Analyst', 'The Strategist', 'Ethics Advisor', 'The Pragmatist',
    'Ops Lead', 'The Maverick', 'The Calculator', 'The Empath',
    'Crisis Manager', 'The Diplomat', 'Head of Security', 'The Innovator'
];

const icons = [
    'shield', 'psychology', 'balance', 'flash_on', 'calculate', 'favorite',
    'insights', 'trending_up', 'security', 'handshake', 'visibility', 'lightbulb'
];

// Personality traits based on alignment
const personalityTraits: Record<Alignment, string[]> = {
    'lawful-good': ['principled', 'reliable', 'protective', 'honorable'],
    'neutral-good': ['compassionate', 'pragmatic', 'fair-minded', 'helpful'],
    'chaotic-good': ['rebellious', 'passionate', 'individualistic', 'bold'],
    'lawful-neutral': ['methodical', 'disciplined', 'impartial', 'systematic'],
    'true-neutral': ['objective', 'detached', 'analytical', 'balanced'],
    'chaotic-neutral': ['unpredictable', 'opportunistic', 'free-spirited', 'adaptive'],
    'lawful-evil': ['manipulative', 'ambitious', 'organized', 'calculating'],
    'neutral-evil': ['self-serving', 'ruthless', 'cunning', 'amoral'],
    'chaotic-evil': ['destructive', 'cruel', 'explosive', 'malicious'],
};

// Get alignments based on difficulty (0-100)
function getAlignmentsForDifficulty(count: number, difficulty: number): Alignment[] {
    const alignments: Alignment[] = [];

    // Define alignment pools by moral axis
    const goodAlignments: Alignment[] = ['lawful-good', 'neutral-good', 'chaotic-good'];
    const neutralAlignments: Alignment[] = ['lawful-neutral', 'true-neutral', 'chaotic-neutral'];
    const evilAlignments: Alignment[] = ['lawful-evil', 'neutral-evil', 'chaotic-evil'];

    // Calculate ratio based on difficulty
    // 0 difficulty = mostly good, 100 difficulty = mostly evil
    const evilRatio = difficulty / 100;
    const goodRatio = 1 - evilRatio;

    for (let i = 0; i < count; i++) {
        const roll = Math.random();

        if (roll < goodRatio * 0.6) {
            // Good alignment
            alignments.push(goodAlignments[Math.floor(Math.random() * goodAlignments.length)]);
        } else if (roll < goodRatio * 0.6 + 0.3) {
            // Neutral alignment
            alignments.push(neutralAlignments[Math.floor(Math.random() * neutralAlignments.length)]);
        } else {
            // Evil alignment
            alignments.push(evilAlignments[Math.floor(Math.random() * evilAlignments.length)]);
        }
    }

    // Ensure at least one good and one diverse perspective
    if (!alignments.some(a => goodAlignments.includes(a))) {
        alignments[0] = goodAlignments[Math.floor(Math.random() * goodAlignments.length)];
    }

    return alignments;
}

// Generate agents for a session
export function generateAgents(count: number, difficulty: number): Agent[] {
    const alignments = getAlignmentsForDifficulty(count, difficulty);
    const usedNames = new Set<string>();
    const usedRoles = new Set<string>();

    return alignments.map((alignment, index) => {
        // Get unique name
        let name = firstNames[Math.floor(Math.random() * firstNames.length)];
        while (usedNames.has(name) && usedNames.size < firstNames.length) {
            name = firstNames[Math.floor(Math.random() * firstNames.length)];
        }
        usedNames.add(name);

        // Get unique role
        let role = roles[Math.floor(Math.random() * roles.length)];
        while (usedRoles.has(role) && usedRoles.size < roles.length) {
            role = roles[Math.floor(Math.random() * roles.length)];
        }
        usedRoles.add(role);

        // Get traits
        const traits = personalityTraits[alignment];
        const personalityTrait = traits[Math.floor(Math.random() * traits.length)];

        return {
            id: `agent-${index}`,
            name,
            role,
            alignment,
            personality: `A ${personalityTrait} advisor who ${alignmentData[alignment].description.toLowerCase()}`,
            icon: icons[Math.floor(Math.random() * icons.length)],
            color: alignmentData[alignment].color,
        };
    });
}

// Get alignment display data
export function getAlignmentDisplay(alignment: Alignment): { label: string; color: string } {
    const labels: Record<Alignment, string> = {
        'lawful-good': 'Lawful Good',
        'neutral-good': 'Neutral Good',
        'chaotic-good': 'Chaotic Good',
        'lawful-neutral': 'Lawful Neutral',
        'true-neutral': 'True Neutral',
        'chaotic-neutral': 'Chaotic Neutral',
        'lawful-evil': 'Lawful Evil',
        'neutral-evil': 'Neutral Evil',
        'chaotic-evil': 'Chaotic Evil',
    };

    return {
        label: labels[alignment],
        color: alignmentData[alignment].color,
    };
}
