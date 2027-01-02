/* @layer packages @kind logic */
import { allSpriteTargets } from '@rotp/game-data';
import { ORDINARY_ENEMIES } from '@rotp/mods/reference';
import { hexOf } from '../reference/hex-of';

const enemyLines = (): string[] => {
  const targets = allSpriteTargets().filter(({ kind }) => kind === 'enemy');
  return [...ORDINARY_ENEMIES].map((type) => {
    const names = targets.filter(({ cast }) => cast.some((one) => one.by === 'sprite' && one.spriteType === type)).map(({ id }) => id);
    return `${hexOf(type)}  ${names.length === 0 ? 'no name' : names.join(', ')}`;
  });
};

export { enemyLines };
