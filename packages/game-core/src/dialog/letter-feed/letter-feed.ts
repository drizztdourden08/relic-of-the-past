/* @layer bridge-wasm @kind logic */
import type { FedLetters } from './letter-feed.type';

const letterFeed: { current: FedLetters | null } = { current: null };

export { letterFeed };
