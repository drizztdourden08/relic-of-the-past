/* @layer shared-game @kind logic */
import { TRIFORCE_PIECE_NAME, TRIFORCE_PIECE_RECEIVE_ID } from './triforce-piece.constants';

const triforcePieceReceiveIdOfName = (standardItemName: string): number | undefined =>
  (standardItemName === TRIFORCE_PIECE_NAME ? TRIFORCE_PIECE_RECEIVE_ID : undefined);

export { triforcePieceReceiveIdOfName };
