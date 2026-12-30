/* @layer bridge-wasm @kind constants */
const FLIGHT_LEVEL = { original: 0, darkToo: 1, bothWorlds: 2 } as const;

const FLIGHT_RULE = { lightBeen: 1, darkBeen: 2, crossOnceBeen: 4, needsPearl: 8, rabbitCalls: 16 } as const;

const DARK_SHIFT = 8;

export { DARK_SHIFT, FLIGHT_LEVEL, FLIGHT_RULE };
