/* @layer shared-game @kind logic */
import type { TargetCell } from '../types';
import { cellIdOf } from './cell-id-of';
import type { CharacterCells } from './character-target.type';

const characterCells = ({ palette, tiles, ...place }: CharacterCells): TargetCell[] =>
  tiles.map((tile) => {
    const source = { ...place, tile };
    return { id: cellIdOf(source), source, palette };
  });

export { characterCells };
