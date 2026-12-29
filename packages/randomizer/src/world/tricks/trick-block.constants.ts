/* @layer shared-game @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { ORIGINAL_PRESET } from '../setting-blocks/setting-words.constants';
import { TRICK_LOGIC_GROUPS } from './trick-groups.constants';
import { trickNameText } from './trick-name-text';
import { trickPreview } from './trick-preview';
import { trickProblem } from './trick-problem';
import type { SettingBlock } from '../setting-pattern';
import type { TrickCommon, TrickFields } from './trick-logic.type';

const groupFieldsOf = ({ id, tricks }: (typeof TRICK_LOGIC_GROUPS)[number]) => [
  [id, {
    kind: 'switch',
    label: msg(`randomizer-world:block.tricks.${id}`),
    help: msg(`randomizer-world:block.tricks.${id}.help`),
    start: false,
  }],
  [`${id}-which`, {
    kind: 'ticks',
    label: msg('randomizer-world:block.tricks.which'),
    of: tricks.map((trick) => ({ value: trick, label: trickNameText(trick) })),
    start: tricks,
    shown: (values: Readonly<Record<string, unknown>>) => values[id] === true,
  }],
] as const;

const TRICK_BLOCK: SettingBlock<TrickFields, TrickCommon> = {
  key: 'tricks',
  label: msg('randomizer-world:block.tricks'),
  help: msg('randomizer-world:block.tricks.help'),
  group: 'tricks',
  places: [],
  fields: {},
  common: Object.fromEntries(TRICK_LOGIC_GROUPS.flatMap(groupFieldsOf)) as unknown as TrickCommon,
  presets: [
    ORIGINAL_PRESET,
    {
      id: 'small',
      label: msg('randomizer-world:block.tricks.preset.small'),
      help: msg('randomizer-world:block.tricks.preset.small.help'),
      common: { small: true },
    },
    {
      id: 'all',
      label: msg('randomizer-world:block.tricks.preset.all'),
      help: msg('randomizer-world:block.tricks.preset.all.help'),
      common: Object.fromEntries(TRICK_LOGIC_GROUPS.map(({ id }) => [id, true])),
    },
  ],
  preview: trickPreview,
  problem: trickProblem,
};

export { TRICK_BLOCK };
