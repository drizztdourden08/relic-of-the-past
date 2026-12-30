/* @layer renderer-app @kind constants */
const HUD_SHOVEL = 16;
const HUD_BOTTLES = 21;
const POUCH_VALUE: Readonly<Record<string, number>> = { mushroom: 1, powder: 2 };

const HUD_MISSED = 'the HUD in use did not take that item, so nothing was used: check that the profile plays with Modern Controls, then call again';

export { HUD_BOTTLES, HUD_MISSED, HUD_SHOVEL, POUCH_VALUE };
