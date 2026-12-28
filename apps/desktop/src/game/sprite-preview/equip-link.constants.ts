/* @layer bridge-wasm @kind constants */
const FULL_HEALTH = 0xa0;

const LINK_READY: Readonly<Record<string, number>> = { 'max-health': FULL_HEALTH, health: FULL_HEALTH, 'moon-pearl': 1, lamp: 1 };

export { FULL_HEALTH, LINK_READY };
