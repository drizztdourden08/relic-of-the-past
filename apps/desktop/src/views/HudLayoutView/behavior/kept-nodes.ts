/* @layer renderer-hud @kind logic */
import type { PlacedNode } from '@rotp/hud';
import type { PlacedLayout } from '../HudLayoutView.type';
import type { PlayHud } from './kept-nodes.type';
import { nodeIdsOf } from './node-ids-of';

const keptNodes = (placed: PlacedLayout, playHud: PlayHud): Pick<PlacedLayout, 'buttons' | 'rest'> => {
  if (playHud === 'keep') return placed;
  if (playHud === 'hide') return { buttons: [], rest: [] };
  const named = new Set(playHud);
  const kept = new Set(placed.all.filter(({ id }) => named.has(id)).flatMap(({ node }) => nodeIdsOf(node)));
  const within = (nodes: readonly PlacedNode[]): PlacedNode[] => nodes.filter(({ id }) => kept.has(id));
  return { buttons: within(placed.buttons), rest: within(placed.rest) };
};

export { keptNodes };
