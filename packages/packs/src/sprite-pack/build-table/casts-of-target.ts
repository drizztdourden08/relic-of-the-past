/* @layer shared-storage @kind logic */
import type { SpriteTableCast } from '@rotp/game-core';
import type { CastCondition, SpriteTargetRecord, TargetCast } from '@rotp/game-data';
import type { PlaceOfScreen, Slot } from './build-table.type';

const spriteCasts = (slot: Slot, when: CastCondition | undefined, placeOf: PlaceOfScreen): SpriteTableCast[] => {
  const base = when?.subtype === undefined ? slot : { ...slot, subtype: when.subtype };
  if (!when?.screen) return [base];
  return when.screen.flatMap((screen) => {
    const place = placeOf(screen);
    return place ? [{ ...base, place }] : [];
  });
};

const castsOf = (cast: TargetCast, target: number, placeOf: PlaceOfScreen): SpriteTableCast[] => {
  if (cast.by === 'sprite') return spriteCasts({ kind: 'sprite', id: cast.spriteType, target }, cast.when, placeOf);
  if (cast.by === 'follower') return [{ kind: 'follower', id: cast.follower, target }];
  if (cast.by === 'ancilla') return [{ kind: 'ancilla', id: cast.ancilla, target }];
  if (cast.by === 'scene') return [{ kind: cast.scene, id: cast.entry, target }];
  return [{ kind: 'item', id: cast.receiptId, target }];
};

const castsOfTarget = (record: SpriteTargetRecord, target: number, placeOf: PlaceOfScreen): SpriteTableCast[] =>
  record.cast.flatMap((cast) => castsOf(cast, target, placeOf));

export { castsOfTarget };
