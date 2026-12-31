/* @layer shared-hud @kind logic */
import type { HudLayout } from '../types/hud-layout';
import type { HudPiece } from './piece.type';
import { PIECES_SCREEN_ID, SPOT_SIDES } from './pieces.constants';

const piecesDocument = (pieces: readonly HudPiece[]): HudLayout => ({
  id: PIECES_SCREEN_ID,
  name: PIECES_SCREEN_ID,
  builtIn: true,
  screen: {
    kind: 'container',
    id: PIECES_SCREEN_ID,
    layout: 'grid',
    columns: ['fill'],
    rows: ['fill'],
    justifyItems: 'start',
    alignItems: 'start',
    children: pieces.map(({ id, at, node }) => ({
      kind: 'container',
      id: `${PIECES_SCREEN_ID}-${id}`,
      direction: 'column',
      place: { column: 1, row: 1 },
      ...SPOT_SIDES[at],
      children: [node],
    })),
  },
});

export { piecesDocument };
