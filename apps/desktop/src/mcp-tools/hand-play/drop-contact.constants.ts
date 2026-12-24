/* @layer renderer-app @kind constants */
// Offsets of Link from standAt at which his hit box touches a drop: what the two hit boxes the drops use have in
// common, 2 pixels inside.
const CONTACT_PX = { left: -13, right: 8, up: -10, down: 14 } as const;

const LIFT_PX = 8;
const PLACE_STEP_PX = 2;
const CONTACT_TILES = 3;

export { CONTACT_PX, CONTACT_TILES, LIFT_PX, PLACE_STEP_PX };
