/* @layer renderer-components @kind logic */
import { changeObject, TILE, toggleTile } from '@app/light-editing';
import { pickedPart } from './picked-part';
import type { StageToolHands } from './stage-tool.type';

const tilesHands: StageToolHands = {
  down: ({ model, stage, at, change }) => {
    const picked = pickedPart(model, stage.selection, stage.part);
    const place = picked?.place;
    if (!picked || !place) return null;
    const tile = { col: Math.floor(at.x / TILE), row: Math.floor(at.y / TILE) };
    change(changeObject(model.project, picked.object.id, (object) => toggleTile(object, place, model.shot.pixels, tile)));
    return null;
  },
};

export { tilesHands };
