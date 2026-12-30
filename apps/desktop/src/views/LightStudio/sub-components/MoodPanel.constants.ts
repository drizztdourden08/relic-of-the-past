/* @layer renderer-components @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Message } from '@drizztdourden08/brock-core/i18n';
import type { ShadowMood } from '@rotp/game-core';

const COLOR_SLIDERS: readonly { key: Exclude<keyof ShadowMood['colors'], 'shade'>; max: number }[] = [
  { key: 'shadeStrength', max: 1.5 }, { key: 'saturation', max: 2 }, { key: 'contrast', max: 2 }, { key: 'exposure', max: 2 }, { key: 'vignette', max: 1 },
  { key: 'drain', max: 1 },
];
const AIR_SLIDERS: readonly { key: keyof ShadowMood['air']; max: number }[] = [
  { key: 'clouds', max: 1 }, { key: 'shafts', max: 1 }, { key: 'dust', max: 2 },
  { key: 'bloom', max: 1.5 }, { key: 'depth', max: 1 }, { key: 'sparkle', max: 3 },
];

const MOOD_NAMES: Readonly<Record<string, Message>> = {
  day: msg('light-studio:moodName.day'),
  evening: msg('light-studio:moodName.evening'),
  night: msg('light-studio:moodName.night'),
  dawn: msg('light-studio:moodName.dawn'),
};

export { AIR_SLIDERS, COLOR_SLIDERS, MOOD_NAMES };
