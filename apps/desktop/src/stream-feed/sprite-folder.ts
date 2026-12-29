/* @layer renderer-lib @kind logic */
import { getSpritesBase } from '@rotp/game-data';

const spriteFolder = (): string | null => {
  const name = getSpritesBase().split('/').filter((piece) => piece !== '').pop();
  if (name === undefined || name.endsWith(':')) return null;
  try {
    return decodeURIComponent(name);
  } catch {
    return null;
  }
};

export { spriteFolder };
