/* @layer shared-game @kind constants */
const LEVELS = ['original', 'dark', 'both'] as const;

const PEARL_WORDS: Readonly<Record<string, 'needed' | 'rabbit' | 'stays'>> = { 'needed': 'needed', 'rabbit': 'rabbit', 'rabbit-stays': 'stays' };

export { LEVELS, PEARL_WORDS };
