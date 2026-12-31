/* @layer shared-features @kind constants */
const PRESET_MASTERS = {
  original: { postProcessingShadows: false, hdGround: false, hdWater: false, hdWeather: false, overworldEdgeEffect: false },
  calm: { postProcessingShadows: true, hdGround: true, hdWater: true, hdWeather: false, overworldEdgeEffect: true },
  everything: { postProcessingShadows: true, hdGround: true, hdWater: true, hdWeather: true, overworldEdgeEffect: true },
} as const;

const PICTURE_PRESETS = Object.keys(PRESET_MASTERS) as (keyof typeof PRESET_MASTERS)[];

export { PICTURE_PRESETS, PRESET_MASTERS };
