/* @layer shared-game @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { SettingBlock } from '../setting-pattern';

const label = msg('randomizer-world:option.kakariko_painting');
const help = msg('randomizer-world:desc.kakariko_painting');

const KAKARIKO_PAINTING_BLOCK: SettingBlock = {
  key: 'kakariko',
  label,
  help,
  group: 'scope',
  lead: 'painting',
  places: [],
  fields: {},
  common: { painting: { kind: 'switch', label, start: true } },
  presets: [],
  preview: () => [],
};

export { KAKARIKO_PAINTING_BLOCK };
