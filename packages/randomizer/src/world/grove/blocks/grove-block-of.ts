/* @layer shared-game @kind logic */
import { priceProblem } from '../../minigames/blocks/price-problem';
import type { SettingBlock, SettingFields } from '../../setting-pattern';
import type { GroveBlockParts } from './grove-block-of.type';
import type { GroveSharedFields } from './grove-fields.type';
import { grovePreset } from './grove-preset';
import { grovePriceFields } from './grove-price-fields';
import { groveText } from './grove-text';
import { GROVE_PRIZE_FIELDS } from './prize-fields.constants';
import { GROVE_OPENS, GROVE_WAY, NO_GROVE_PRESET } from './shared-fields.constants';

const groveBlockOf = <Own extends SettingFields>(parts: GroveBlockParts<Own>): SettingBlock<GroveSharedFields & Own> => {
  const { game, own, price, originalPrice, presets, preview } = parts;
  return {
    key: `grove_${game}`,
    label: groveText(game),
    help: groveText(`${game}.help`),
    group: 'minigames',
    places: [{ id: `grove-${game}`, label: groveText(game) }],
    fields: { way: GROVE_WAY, opens: GROVE_OPENS, ...own, ...GROVE_PRIZE_FIELDS, ...grovePriceFields(price, originalPrice) },
    presets: [NO_GROVE_PRESET, grovePreset('plain', {}), ...presets],
    preview,
    problem: priceProblem,
  };
};

export { groveBlockOf };
