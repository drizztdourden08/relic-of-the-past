/* @layer shared-game @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { fieldValueIs } from '../field-value-is';
import { heldNumber } from './held-number';
import type { RangeField, SettingRange } from '../setting-field.type';
import type { FieldCodec } from './field-codec.type';

const FROM = '_from';
const TO = '_to';

const RANGE_CODEC: FieldCodec<RangeField, SettingRange> = {
  rows: ({ min, max, start: [from, to] }) => [
    { suffix: FROM, part: msg('randomizer-world:tpl.setting.from'), seed: { kind: 'range', range: { min, max }, baseline: from } },
    { suffix: TO, part: msg('randomizer-world:tpl.setting.to'), seed: { kind: 'range', range: { min, max }, baseline: to } },
  ],
  read: (field, valueOf) => {
    const from = heldNumber(valueOf(FROM), field.start[0], field);
    const to = heldNumber(valueOf(TO), field.start[1], field);
    return [Math.min(from, to), Math.max(from, to)];
  },
  holds: fieldValueIs.range,
  write: (_field, [from, to]) => ({ [FROM]: from, [TO]: to }),
};

export { RANGE_CODEC };
