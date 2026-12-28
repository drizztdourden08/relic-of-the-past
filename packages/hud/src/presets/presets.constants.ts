/* @layer shared-hud @kind constants */
import { readPreset } from './read-preset';
import { PRESET_SOURCES } from './preset-sources.constants';
import type { HudPreset } from './presets.type';

const HUD_PRESETS: readonly HudPreset[] = PRESET_SOURCES.map(readPreset);

export { HUD_PRESETS };
