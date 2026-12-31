/* @layer renderer-components @kind logic */
import type { ReadMod } from '@rotp/mods';
import type { ModPiece } from '../ModHud.type';

const piecesOf = (found: readonly ReadMod[], modId: string): ModPiece[] => {
  const one = found.find(({ id }) => id === modId);
  return one?.ok === true ? one.mod.hud.map((piece) => ({ modId, piece })) : [];
};

export { piecesOf };
