/* @layer bridge-wasm @kind constants */
const ROOM_AROUND = { changed: 2, objects: 5, crop: 2 } as const;
const LARGEST_SHARE = 0.4;
const SKY_CHANNEL = 3;
const SMALL_EDIT_CELLS = 4;
const PATCHED_VALUES = ['surface', 'plan', 'marks', 'tint', 'land'] as const;

export { LARGEST_SHARE, PATCHED_VALUES, ROOM_AROUND, SKY_CHANNEL, SMALL_EDIT_CELLS };
