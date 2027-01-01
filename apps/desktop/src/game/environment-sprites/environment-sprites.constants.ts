/* @layer app-view @kind data */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { EnvironmentSpriteId } from '@rotp/features';

const sprite = (id: EnvironmentSpriteId, bit: number, enabled: boolean) => ({
  id, label: msg(`settings-graphics:sprite.${id}.label`), bit, enabled, before: `environment-sprites/${id}-before.png`,
  after: `environment-sprites/${id}-after.${id === 'animatedBush' ? 'gif' : 'png'}`,
});

const ENVIRONMENT_SPRITES = [
  sprite('treeCrowns', 1, true),
  sprite('treeRoots', 2, true),
  sprite('cliffShade', 4, true),
  sprite('doorPosts', 8, true),
  sprite('animatedBush', 16, false),
] as const;

export { ENVIRONMENT_SPRITES };
