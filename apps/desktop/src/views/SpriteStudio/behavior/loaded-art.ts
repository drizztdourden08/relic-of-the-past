/* @layer renderer-components @kind logic */
import type { SpriteTargetRecord } from '@rotp/game-data';
import type { SpriteStudioHost } from '../SpriteStudio.type';
import { gameArtOf } from './game-art-of';
import type { StudioArt } from './studio-art.type';

const loadedArt = async (
  load: SpriteStudioHost['loadGameArt'], target: SpriteTargetRecord,
): Promise<Array<[string, StudioArt]>> => {
  const extracted = await load(target).catch(() => null);
  return extracted ? [[target.id, gameArtOf(extracted)]] : [];
};

export { loadedArt };
