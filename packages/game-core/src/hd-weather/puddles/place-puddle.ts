/* @layer bridge-wasm @kind logic */
import { puddleDice } from './puddle-dice';
import { puddleInRoom } from './puddle-in-room';
import type { Land, PuddleDraft } from './puddles.type';
import { showsBareGround } from './shows-bare-ground';
import { sizeThatFits } from './size-that-fits';

const placePuddle = (land: Land, draft: PuddleDraft, col: number, row: number): void => {
  const puddle = puddleInRoom(col, row), { room } = draft;
  if (!puddle) return;
  if (showsBareGround(land, puddle)) draft.wanted += 1;
  const onBare = sizeThatFits(land, puddle, 'bare'), onGrown = onBare > 0 ? 0 : sizeThatFits(land, puddle, 'grown');
  if (onBare > 0) draft.bare.push({ room, size: onBare, order: 0 });
  if (onGrown > 0) draft.grown.push({ room, size: onGrown, order: puddleDice(col + 23, row + 13) });
};

export { placePuddle };
