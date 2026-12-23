/* @layer bridge-wasm @kind constants */
import { blockOffsetOf } from '../block-offset-of';
import {
  SRM_AP_RECEIVED_INDEX, SRM_AP_ROOM_HASH, SRM_AP_ROOM_HASH_COUNT, SRM_EMPTY_RUNG, SRM_EMPTY_RUNG_COUNT, SRM_EVENT_LEDGER, SRM_EVENT_LEDGER_COUNT,
  SRM_MUSHROOM_BEHIND_POWDER, SRM_PENDING_CRYSTAL, SRM_POND_THROWS, SRM_PRIZE_TAKEN, SRM_PRIZE_TAKEN_COUNT, SRM_SHOP_SOLD, SRM_SHOP_SOLD_COUNT,
  SRM_SUBSTITUTION_TAKEN, SRM_SUBSTITUTION_TAKEN_COUNT, SRM_SWORD_AT_SMITHS, SRM_WALLET_LADDER_INDEX, SRM_WISH_POND_THROWS,
  SRM_WISH_POND_THROWS_COUNT,
} from '../hook-save-bytes';
import { fieldFamily } from './field-family';
import { fieldKey } from './field-key';
import type { SaveField } from './save-field.type';

const hookByte = (id: string, address: number, nameKey: string, kind: 'u8' | 'u16' = 'u8'): SaveField => (
  { id: `hook.${id}`, group: 'hook', kind, offset: blockOffsetOf(address), owner: 'hook', nameKey }
);

const hookBytes = (id: string, address: number, count: number, nameKey: string): SaveField[] => (
  fieldFamily({ id: `hook.${id}`, group: 'hook', owner: 'hook', nameKey, base: blockOffsetOf(address), count })
);

const hookBits = (id: string, address: number, count: number, nameKey: string): SaveField[] => (
  hookBytes(id, address, count, nameKey).map((field) => ({ ...field, bits: true }))
);

const HOOK_FIELDS: readonly SaveField[] = [
  ...hookBits('substitution-taken', SRM_SUBSTITUTION_TAKEN, SRM_SUBSTITUTION_TAKEN_COUNT, fieldKey('save-fields:hook.substitution-taken')),
  hookByte('wallet-ladder', SRM_WALLET_LADDER_INDEX, fieldKey('save-fields:hook.wallet-ladder')),
  ...hookBytes('empty-rung', SRM_EMPTY_RUNG, SRM_EMPTY_RUNG_COUNT, fieldKey('save-fields:hook.empty-rung')),
  ...hookBits('prize-taken', SRM_PRIZE_TAKEN, SRM_PRIZE_TAKEN_COUNT, fieldKey('save-fields:hook.prize-taken')),
  hookByte('pending-crystal', SRM_PENDING_CRYSTAL, fieldKey('save-fields:hook.pending-crystal')),
  hookByte('pond-throws', SRM_POND_THROWS, fieldKey('save-fields:hook.pond-throws')),
  ...hookBytes('wish-pond-throws', SRM_WISH_POND_THROWS, SRM_WISH_POND_THROWS_COUNT, fieldKey('save-fields:hook.wish-pond-throws')),
  hookByte('sword-at-smiths', SRM_SWORD_AT_SMITHS, fieldKey('save-fields:hook.sword-at-smiths')),
  hookByte('mushroom-behind-powder', SRM_MUSHROOM_BEHIND_POWDER, fieldKey('save-fields:hook.mushroom-behind-powder')),
  ...hookBytes('shop-sold', SRM_SHOP_SOLD, SRM_SHOP_SOLD_COUNT, fieldKey('save-fields:hook.shop-sold')),
  ...hookBits('event-ledger', SRM_EVENT_LEDGER, SRM_EVENT_LEDGER_COUNT, fieldKey('save-fields:hook.event-ledger')),
  hookByte('ap-received-index', SRM_AP_RECEIVED_INDEX, fieldKey('save-fields:hook.ap-received-index'), 'u16'),
  ...hookBytes('ap-room-hash', SRM_AP_ROOM_HASH, SRM_AP_ROOM_HASH_COUNT, fieldKey('save-fields:hook.ap-room-hash')),
];

export { HOOK_FIELDS };
