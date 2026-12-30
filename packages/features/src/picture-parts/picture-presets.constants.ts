/* @layer shared-features @kind constants */
const PRESET_MASTERS = {
  original: { postProcessingShadows: false, hdWater: false, hdWeather: false, overworldEdgeEffect: false },
  calm: { postProcessingShadows: true, hdWater: true, hdWeather: false, overworldEdgeEffect: true },
  everything: { postProcessingShadows: true, hdWater: true, hdWeather: true, overworldEdgeEffect: true },
} as const;

export { PRESET_MASTERS };
