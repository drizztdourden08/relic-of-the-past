/* @layer bridge-wasm @kind constants */
const ROOMS_PX = 10240;
const ROOM_PX = 512;
const HALF_PX = 256;
const KEPT_ROOMS = 10;
const SHARE_STEPS = 12;
const ROOMS_PART = 1 << 2;
const ALL_FIGURES = 255;
const BODY_LAYER = 6;
const MASK_CHANNELS = 2;
const WAY_KINDS = { first: 0x80, end: 0xb0, outside: 0x8e } as const;
const LINTEL_PX = 24;
const OVER_LINTEL_PX = 12;
const SHOWN_MARK = 127;

export { ALL_FIGURES, BODY_LAYER, HALF_PX, KEPT_ROOMS, LINTEL_PX, MASK_CHANNELS, OVER_LINTEL_PX, ROOM_PX, ROOMS_PART, ROOMS_PX, SHARE_STEPS, SHOWN_MARK, WAY_KINDS };
