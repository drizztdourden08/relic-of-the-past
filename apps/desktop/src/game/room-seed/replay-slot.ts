/* @layer renderer-app @kind logic */
import type { KeptGreeting } from './room-seed.type';

const replaySlot: { next: KeptGreeting | null; isSpeaking: boolean } = { next: null, isSpeaking: false };

export { replaySlot };
