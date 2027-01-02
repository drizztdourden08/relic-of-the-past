/* @layer shared-features @kind constants */
const PRESET_LIGHT = { lightTime: 'moves', lightDayMinutes: 24, lightHour: 12, flameStyle: 'pixel' } as const;

const PRESET_MASTERS = {
  original: { postProcessingShadows: false, hdGround: false, hdWater: false, hdWeather: false, seasons: 'off', overworldEdgeEffect: false, enemyBurn: false },
  calm: { postProcessingShadows: true, hdGround: true, hdWater: true, hdWeather: false, seasons: 'off', overworldEdgeEffect: true, enemyBurn: true },
  everything: { postProcessingShadows: true, hdGround: true, hdWater: true, hdWeather: true, seasons: 'changing', overworldEdgeEffect: true, enemyBurn: true },
} as const;

const PICTURE_PRESETS = Object.keys(PRESET_MASTERS) as (keyof typeof PRESET_MASTERS)[];

export { PICTURE_PRESETS, PRESET_LIGHT, PRESET_MASTERS };
