/* @layer bridge-wasm @kind logic */
import { wasmRenderPieceFrame } from '@rotp/game-core';
import { STILL_ALIVE_MS, msToNextPiece, needsNewPicture, pieceOfStep, readPiece, spotOfRound, writePiece } from '@rotp/play-modes';
import type { DrawnPiece } from '@rotp/play-modes';
import type { PieceTurn } from './hider.type';
import { visiblePart } from './visible-part';

const createPieceSender = (send: (bytes: Uint8Array) => void, show: (piece: DrawnPiece) => void) => {
  let nextAt = 0;
  let sentStep: number | null = null;
  let sent: Uint8Array | null = null;
  let isBusy = false;

  const write = async ({ game, round, step }: PieceTurn): Promise<void> => {
    const picture = wasmRenderPieceFrame();
    if (picture === null) return;
    const { part, link } = visiblePart(picture);
    const piece = pieceOfStep({ rules: game.rules, step, screen: part, spot: spotOfRound(game.seed, round.number), link });
    if (piece === null) return;
    const cut = { ...piece, x: piece.x + part.x, y: piece.y + part.y };
    const bytes = await writePiece({ picture, cut, round: round.number, step });
    send(bytes);
    sent = bytes;
    sentStep = step;
    nextAt = performance.now() + msToNextPiece(bytes.length);
    const drawn = await readPiece(bytes);
    if (drawn !== null) show(drawn);
  };

  return (turn: PieceTurn, isClear: boolean): void => {
    const now = performance.now();
    if (isBusy || now < nextAt) return;
    if (!isClear || !needsNewPicture(turn.game.rules, sentStep, turn.step)) {
      if (sent !== null) send(sent);
      nextAt = now + STILL_ALIVE_MS;
      return;
    }
    isBusy = true;
    void write(turn).finally(() => { isBusy = false; });
  };
};

export { createPieceSender };
