/* @layer shared-game @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { recordBy } from '../../keyed-record';
import { MAX_HEART_CAP, STARTING_HEARTS } from '../difficulty/difficulty';
import { progressiveTierName } from '../progressive/progressive-display-names';
import { PROGRESSIVE_FAMILIES } from '../progressive/progressive-families.constants';
import { GEAR_BOTTLE_CHOICES, GEAR_ITEM_CHOICES } from './gear-items.constants';
import type { ProgressiveFamilyDef } from '../progressive/progressive.type';
import type { RangeField } from '../setting-pattern';
import type { GearCommon } from './gear-setting.type';

const NO_LEVEL = msg('randomizer-world:block.gear.none');

const levelField = (family: ProgressiveFamilyDef): RangeField => ({
  kind: 'range',
  label: msg(`randomizer-world:block.gear.${family.id}`),
  min: 0,
  max: family.tiers.length,
  start: [0, 0],
  valueText: (level) => (level === 0 ? NO_LEVEL : progressiveTierName(family, level - 1)),
});

const GEAR_FIELDS: GearCommon = {
  items: { kind: 'ticks', label: msg('randomizer-world:block.gear.items'), of: GEAR_ITEM_CHOICES, start: [] },
  more: {
    kind: 'range', label: msg('randomizer-world:block.gear.more'), help: msg('randomizer-world:block.gear.more.help'),
    min: 0, max: GEAR_ITEM_CHOICES.length, start: [0, 0],
  },
  ...recordBy(PROGRESSIVE_FAMILIES, (family) => family.id, levelField),
  hearts: { kind: 'range', label: msg('randomizer-world:block.gear.hearts'), min: STARTING_HEARTS, max: MAX_HEART_CAP, start: [STARTING_HEARTS, STARTING_HEARTS] },
  bottles: { kind: 'range', label: msg('randomizer-world:block.gear.bottles'), min: 0, max: 4, start: [0, 0] },
  contents: {
    kind: 'ticks', label: msg('randomizer-world:block.gear.contents'), of: GEAR_BOTTLE_CHOICES, start: ['empty'],
    shown: ({ bottles }) => Array.isArray(bottles) && Number(bottles[1]) > 0,
  },
  bombbag: {
    kind: 'range', label: msg('randomizer-world:block.gear.bombbag'), help: msg('randomizer-world:block.gear.bombbag.help'), min: 0, max: 7, start: [0, 0],
  },
  quiver: {
    kind: 'range', label: msg('randomizer-world:block.gear.quiver'), help: msg('randomizer-world:block.gear.quiver.help'), min: 0, max: 7, start: [0, 0],
  },
  magic: {
    kind: 'range', label: msg('randomizer-world:block.gear.magic'), help: msg('randomizer-world:block.gear.magic.help'), min: 0, max: 2, start: [0, 0],
  },
  bombs: { kind: 'range', label: msg('randomizer-world:block.gear.bombs'), help: msg('randomizer-world:block.gear.bag.help'), min: 0, max: 50, step: 5, start: [0, 0] },
  arrows: { kind: 'range', label: msg('randomizer-world:block.gear.arrows'), help: msg('randomizer-world:block.gear.bag.help'), min: 0, max: 70, step: 5, start: [0, 0] },
  rupees: { kind: 'range', label: msg('randomizer-world:block.gear.rupees'), min: 0, max: 950, step: 50, start: [0, 0] },
  extra: { kind: 'switch', label: msg('randomizer-world:block.gear.extra'), help: msg('randomizer-world:block.gear.extra.help'), start: false },
};

export { GEAR_FIELDS };
