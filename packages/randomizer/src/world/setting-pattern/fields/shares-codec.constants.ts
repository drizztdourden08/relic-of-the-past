/* @layer shared-game @kind constants */
import { fieldValueIs } from '../field-value-is';
import { heldNumber } from './held-number';
import { partSuffixOf } from './part-suffix-of';
import type { SharesField, SettingShares } from '../setting-field.type';
import type { FieldCodec } from './field-codec.type';

const PERCENT = { min: 0, max: 100 } as const;

const SHARES_CODEC: FieldCodec<SharesField, SettingShares> = {
  rows: ({ of, start }) => of.map(({ value, label }) => ({
    suffix: partSuffixOf(value), part: label, seed: { kind: 'range', range: PERCENT, baseline: start[value] ?? 0 },
  })),
  read: ({ of, start }, valueOf) => Object.fromEntries(of.map(({ value }) =>
    [value, heldNumber(valueOf(partSuffixOf(value)), start[value] ?? 0, PERCENT)])),
  holds: fieldValueIs.shares,
  write: ({ of }, shares) => Object.fromEntries(of.map(({ value }) => [partSuffixOf(value), shares[value] ?? 0])),
};

export { SHARES_CODEC };
