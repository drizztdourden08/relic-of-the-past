/* @layer bridge-wasm @kind constants */
import type { ShowerPlace } from '../showers';
import type { Bed } from './rain-sound.type';

const BED_IDS: Readonly<Record<Bed, number>> = { outside: 1, inside: 3 };
const BED_OF: Readonly<Record<ShowerPlace, Bed | null>> = { open: 'outside', nearDoor: 'inside', map: 'inside', elsewhere: null };
const BEDS: readonly Bed[] = ['outside', 'inside'];
const BED_LEVEL = 0.8;
const UNDER_OWN_BED = 0.3;
const THUNDER_ID = 54;
const THUNDER = { nearAfterMs: 1100, farAfterMs: 2600, windowMs: 600, near: 0.8, far: 0.35, inside: 0.5 } as const;
const LOOP = { lead: 0.3, length: 2.4, blend: 0.4 } as const;
const THUNDER_SECONDS = 4;
const SWELL_SECONDS = 0.35;
const FULL_SAMPLE = 32768;
const CHANNELS = 2;

export { BED_IDS, BED_LEVEL, BED_OF, BEDS, CHANNELS, FULL_SAMPLE, LOOP, SWELL_SECONDS, THUNDER, THUNDER_ID, THUNDER_SECONDS, UNDER_OWN_BED };
