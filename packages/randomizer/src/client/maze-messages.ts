/* @layer bridge-wasm @kind logic */
import type { ReceiptLine } from '@rotp/game-core';
import { giverLineOf } from '../receipt-text/giver-lines';
import { ENGLISH_VOICE } from '../receipt-text/receipt-voice';
import type { Placement } from '../world/fill/placement.type';
import { MAZE_LOCATION, MAZE_START_MESSAGE, mazeOfSeed } from '../world/minigames/maze';
import type { PlanHintLine } from './hint-messages.type';
import { itemTextAt } from './item-text-at';
import type { ReceiptTextSources } from './receipt-plan-messages.type';

/** The woman at the start names the time and the prize. The original line has the original time in it. */
const appendMazeLines = (
  { seed, minigames, locations }: Placement, lines: ReceiptLine[], { voice = ENGLISH_VOICE, shownPlayerOf, foreignItemOf }: ReceiptTextSources,
): PlanHintLine[] => {
  const maze = minigames?.maze;
  if (maze === undefined) return [];
  const item = itemTextAt(MAZE_LOCATION, { items: locations, voice, shownPlayerOf }, foreignItemOf);
  const seconds = String(mazeOfSeed(seed, maze).clockSteps - 1);
  lines.push(giverLineOf('mazeStart', { item, seconds }, voice));
  return [{ vanillaId: MAZE_START_MESSAGE, index: lines.length - 1 }];
};

export { appendMazeLines };
