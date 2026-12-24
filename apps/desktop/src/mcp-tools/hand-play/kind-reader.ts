/* @layer renderer-app @kind logic */
import { wasmGetReplacementTileState } from '@rotp/game-core';
import type { LiveTiles } from '@rotp/game-core';
import { SCREEN_TILES } from './hand-play.constants';
import { CELL, HAMMER_PEG, OUTDOOR_KINDS, PEG_BLOCK } from './object-kinds.constants';
import { roomObjectKind } from './room-object-kind';
import type { KindAt } from './screen-objects.type';

const outdoorReader = (attrs: Uint8Array, blocks: Uint16Array): KindAt => ({ row, col }) => {
  const block = blocks[Math.floor(row / CELL) * (SCREEN_TILES / CELL) + Math.floor(col / CELL)];
  return block === PEG_BLOCK ? HAMMER_PEG : OUTDOOR_KINDS[attrs[row * SCREEN_TILES + col] ?? 0] ?? null;
};

const kindReader = ({ blocks }: LiveTiles): ((attrs: Uint8Array) => KindAt) => {
  if (blocks) return (attrs) => outdoorReader(attrs, blocks);
  const states = wasmGetReplacementTileState() ?? [];
  return (attrs) => ({ row, col }) => roomObjectKind(attrs[row * SCREEN_TILES + col] ?? 0, states);
};

export { kindReader };
