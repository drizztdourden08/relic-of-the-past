/* @layer bridge-wasm @kind constants */
const DOOR = { cellMask: 0x1fff, lowerFloor: 0x2000, closed: 0xf0, quarter: 32, maxDepth: 10, shownDepth: 1, shutter: 68, twoWayShutter: 24 } as const;

export { DOOR };
