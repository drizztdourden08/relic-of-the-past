/* @layer renderer-components @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Message } from '@drizztdourden08/brock-core/i18n';
import type { EffectName } from './useCanvasOverlayLoop.type';

const EFFECT_WORDS: Readonly<Record<EffectName, string>> = {
  ground: 'Ground', holes: 'Holes', cover: 'Transitions', seasons: 'Seasons', snow: 'Snow', light: 'Light and shadows', water: 'Water', weather: 'Weather',
};

const EFFECT_NAMES: Readonly<Record<EffectName, Message>> = {
  holes: msg('settings-gameplay:fluid-stairs.label'),
  cover: msg('settings-gameplay:fluid-world.label'),
  ground: msg('settings-graphics:hd-ground.label'),
  seasons: msg('settings-graphics:seasons.label'),
  snow: msg('settings-graphics:seasons.label'),
  light: msg('settings-graphics:light-and-shadows.label'),
  water: msg('settings-graphics:hd-water.label'),
  weather: msg('settings-graphics:hd-weather.label'),
};

const ARRIVAL_MS = 700;

const MS_PER_SECOND = 1000;

export { ARRIVAL_MS, EFFECT_NAMES, EFFECT_WORDS, MS_PER_SECOND };
