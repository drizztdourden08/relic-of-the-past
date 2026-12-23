/* @layer bridge-wasm @kind logic */
import { getItemByGameId } from '@rotp/game-data';
import type { ItemId } from '@rotp/game-data';
import { BOTTLE_SLOT, BY_VALUE, LADDERS, MIRROR, SIMPLE } from '../../tracker/item-ids';
import {
  ARROWS_FIELD_ID, BOMBS_FIELD_ID, BOW_FIELD_ID, EMPTY_BOTTLE, HELD_ARROWS, HELD_BOMBS, LADDER_FIELDS, MIRROR_FIELD_ID, MIRROR_HELD,
  SIMPLE_FIELDS, SWORD_AND_SHIELD, SWORD_AND_SHIELD_RECEIVE_ID, VALUE_FIELDS,
} from './presets.constants';
import type { ItemGrant } from './preset.type';

type NativeGrant = readonly [receiveItemId: number, grant: ItemGrant];

const keysOf = <T extends object>(table: T): (keyof T)[] => Object.keys(table) as (keyof T)[];

const ladderGrants = (): NativeGrant[] => keysOf(LADDERS).flatMap((name) => {
  const { fieldId, step } = LADDER_FIELDS[name];
  const ladder: readonly number[] = LADDERS[name];
  return ladder.map((receiveItemId, rung): NativeGrant => {
    const tier = [fieldId, (rung + 1) * step] as const;
    return [receiveItemId, { sets: fieldId === BOW_FIELD_ID ? [tier, [ARROWS_FIELD_ID, HELD_ARROWS]] : [tier] }];
  });
});

const valueGrants = (): NativeGrant[] => keysOf(VALUE_FIELDS).flatMap((name) => (
  Object.entries(BY_VALUE[name]).map(([value, receiveItemId]): NativeGrant => [receiveItemId, { sets: [[VALUE_FIELDS[name], Number(value)]] }])
));

const bottleGrants = (): NativeGrant[] => [
  [BOTTLE_SLOT, { bottle: EMPTY_BOTTLE }],
  ...Object.entries(BY_VALUE.bottle).map(([contents, receiveItemId]): NativeGrant => [receiveItemId, { bottle: Number(contents) }]),
];

const simpleGrants = (): NativeGrant[] => keysOf(SIMPLE).map((name): NativeGrant => {
  const fieldId = SIMPLE_FIELDS[name];
  return [SIMPLE[name], { sets: [[fieldId, fieldId === BOMBS_FIELD_ID ? HELD_BOMBS : 1]] }];
});

const build = (): Map<ItemId, ItemGrant> => {
  const grants = new Map<ItemId, ItemGrant>();
  const native: NativeGrant[] = [
    ...ladderGrants(), ...valueGrants(), ...bottleGrants(), ...simpleGrants(),
    [MIRROR, { sets: [[MIRROR_FIELD_ID, MIRROR_HELD]] }],
    [SWORD_AND_SHIELD_RECEIVE_ID, SWORD_AND_SHIELD],
  ];
  for (const [receiveItemId, grant] of native) {
    const id = getItemByGameId({ receiveItemId })?.id;
    if (id !== undefined) grants.set(id, grant);
  }
  return grants;
};

let built: Map<ItemId, ItemGrant> | null = null;

/** What each item of the inventory writes into a file, read from the tracker's own item tables. */
const itemGrants = (): ReadonlyMap<ItemId, ItemGrant> => {
  built ??= build();
  return built;
};

export { itemGrants };
