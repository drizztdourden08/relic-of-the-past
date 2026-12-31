/* @layer packages @kind logic */
import { z } from 'zod';
import { MOD_KEY_RE } from '../manifest/mod-manifest.constants';
import { GAME_ROOMS, HEX_NUMBER, LAST_PERSON, ROOM_LIMITS } from './mod-rooms.constants';

const number = z.union([z.number().int().nonnegative(), z.string().regex(HEX_NUMBER).transform((text) => Number.parseInt(text, 16))]);
const tile = z.number().int().min(0).max(ROOM_LIMITS.lastTile);
const at = z.tuple([tile, tile]);
const below = z.boolean().default(false);

const modRoomSchema = z.strictObject({
  like: number.refine((room) => room < GAME_ROOMS).optional(),
  changes: number.refine((room) => room < GAME_ROOMS).optional(),
  bare: z.boolean().default(false),
  without: z.array(at).max(ROOM_LIMITS.objects).default([]),
  objects: z.array(z.strictObject({
    object: number,
    at,
    size: z.number().int().min(0).max(15).default(0),
    layer: z.union([z.literal(1), z.literal(2), z.literal(3)]).default(1),
  })).max(ROOM_LIMITS.objects).default([]),
  chests: z.array(z.strictObject({ at, item: z.union([number.refine((item) => item <= ROOM_LIMITS.item), z.string().regex(MOD_KEY_RE).refine((name) => !name.startsWith('0x'))]), big: z.boolean().default(false) }))
    .max(ROOM_LIMITS.chests).default([]),
  people: z.array(z.union([
    z.strictObject({ type: number.refine((type) => type <= LAST_PERSON), at, below }),
    z.strictObject({ person: z.string().regex(MOD_KEY_RE), at, below }),
  ]))
    .max(ROOM_LIMITS.people).optional(),
  dark: z.boolean().optional(),
  door: z.number().int().min(0).max(ROOM_LIMITS.outsideDoor).optional(),
});

export { modRoomSchema };
