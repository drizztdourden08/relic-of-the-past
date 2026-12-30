/* @layer shared-game @kind logic */
import type { OneHit } from './one-hit.type';

const inDungeons = (oneHit: OneHit | undefined): boolean => oneHit?.where === 'everywhere' || oneHit?.where === 'dungeons';

const inCaves = (oneHit: OneHit | undefined): boolean => oneHit?.where === 'everywhere';

const sparesFromHarm = { inCaves, inDungeons } as const;

export { sparesFromHarm };
