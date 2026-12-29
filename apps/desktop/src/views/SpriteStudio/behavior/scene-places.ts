/* @layer renderer-components @kind logic */
import type { SpriteTargetRecord } from '@rotp/game-data';
import type { ScenePlace } from '../SpriteStudio.type';

const scenePlaces = ({ cast }: SpriteTargetRecord): ScenePlace[] =>
  [...new Set(cast.flatMap((member) => (member.by === 'scene' ? [member.scene] : [])))];

export { scenePlaces };
