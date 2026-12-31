/* @layer shared-features @kind constants */
const PRESET_MASTERS = {
  original: { postProcessingShadows: false, hdGround: false, hdStone: false, hdWalls: false, hdWater: false, hdWeather: false, seasons: 'off', overworldEdgeEffect: false },
  calm: { postProcessingShadows: true, hdGround: true, hdStone: true, hdWalls: true, hdWater: true, hdWeather: false, seasons: 'off', overworldEdgeEffect: true },
  everything: { postProcessingShadows: true, hdGround: true, hdStone: true, hdWalls: true, hdWater: true, hdWeather: true, seasons: 'changing', overworldEdgeEffect: true },
} as const;

const PICTURE_PRESETS = Object.keys(PRESET_MASTERS) as (keyof typeof PRESET_MASTERS)[];

export { PICTURE_PRESETS, PRESET_MASTERS };
