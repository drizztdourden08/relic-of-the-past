/* @layer bridge-wasm @kind logic */
import { fieldById, readField, writeField } from '@rotp/game-core';
import { getItem } from '@rotp/game-data';
import { applyWrites } from '../writers';
import {
  HEALTH_CAPACITY_ID, HEALTH_ID, HEART, HEART_CONTAINER_RECEIVE_IDS, HEART_PIECES_ID, HEART_PIECE_RECEIVE_ID, PIECES_PER_HEART,
} from './presets.constants';
import type { Granter } from './preset.type';

const addHeart = (scratch: Uint8Array): void => {
  const capacity = fieldById(HEALTH_CAPACITY_ID);
  const health = fieldById(HEALTH_ID);
  if (capacity === null || health === null) return;
  const full = Math.min(capacity.range?.max ?? Number.MAX_SAFE_INTEGER, readField(scratch, capacity) + HEART);
  applyWrites(scratch, writeField(scratch, capacity, full));
  applyWrites(scratch, writeField(scratch, health, full));
};

const addPiece = (scratch: Uint8Array): void => {
  const pieces = fieldById(HEART_PIECES_ID);
  if (pieces === null) return;
  const held = readField(scratch, pieces) + 1;
  applyWrites(scratch, writeField(scratch, pieces, held % PIECES_PER_HEART));
  if (held >= PIECES_PER_HEART) addHeart(scratch);
};

/** A heart container adds a full heart; a piece of heart counts toward the next one. */
const grantHeart: Granter = (scratch, itemId) => {
  const receiveItemId = getItem(itemId).gameId?.receiveItemId;
  if (receiveItemId === undefined) return;
  if (HEART_CONTAINER_RECEIVE_IDS.includes(receiveItemId)) addHeart(scratch);
  else if (receiveItemId === HEART_PIECE_RECEIVE_ID) addPiece(scratch);
};

export { grantHeart };
