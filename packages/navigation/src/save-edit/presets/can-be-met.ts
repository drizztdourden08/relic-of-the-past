/* @layer bridge-wasm @kind logic */
import type { Requirement } from '@rotp/game-data';

const canBeMet = (req: Requirement): boolean => {
  if ('impossible' in req) return false;
  if ('allOf' in req) return req.allOf.every(canBeMet);
  return 'anyOf' in req ? req.anyOf.some(canBeMet) : true;
};

export { canBeMet };
