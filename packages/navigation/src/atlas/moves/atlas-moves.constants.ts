/* @layer bridge-wasm @kind constants */
const AREA_PREFIX = 'overworld:';

const CAME_PREFIX = 'came:';

const ROOM_PREFIX = 'room:';

const NEEDS_OF_THE_PLACE: ReadonlySet<number> = new Set([0x25]);

export { AREA_PREFIX, CAME_PREFIX, NEEDS_OF_THE_PLACE, ROOM_PREFIX };
