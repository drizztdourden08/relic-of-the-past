/* @layer bridge-wasm @kind logic */
import { listPuddles } from './list-puddles';
import { placePuddle } from './place-puddle';
import { ROOM, ROOMS_PER_STEP } from './puddles.constants';
import type { Land, PuddleDraft, PuddleInputs } from './puddles.type';

const puddlesInSteps = (land: Land): (() => PuddleInputs | null) => {
  const { home: [left, top], width, height } = land.standing;
  const firstCol = Math.floor(left / ROOM.x), firstRow = Math.floor(top / ROOM.y);
  const cols = Math.ceil((left + width) / ROOM.x) - firstCol, rows = Math.ceil((top + height) / ROOM.y) - firstRow;
  const draft: PuddleDraft = { bare: [], grown: [], wanted: 0, room: 0 };
  return () => {
    for (const end = Math.min(cols * rows, draft.room + ROOMS_PER_STEP); draft.room < end; draft.room += 1) {
      placePuddle(land, draft, firstCol + (draft.room % cols), firstRow + Math.floor(draft.room / cols));
    }
    if (draft.room < cols * rows) return null;
    return { vectors: { u_puddleRooms: [firstCol, firstRow, cols, rows] }, lists: { u_puddles: listPuddles(draft) } };
  };
};

export { puddlesInSteps };
