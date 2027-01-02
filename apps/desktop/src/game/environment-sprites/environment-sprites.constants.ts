/* @layer app-view @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';

const ENVIRONMENT_SPRITES = [
  {
    id: 'treeCrowns', label: msg('settings-graphics:sprite.treeCrowns.label'), bit: 1, enabled: true,
    before: 'environment-sprites/treeCrowns-before.png', after: 'environment-sprites/treeCrowns-after.png',
  },
  {
    id: 'treeRoots', label: msg('settings-graphics:sprite.treeRoots.label'), bit: 2, enabled: true,
    before: 'environment-sprites/treeRoots-before.png', after: 'environment-sprites/treeRoots-after.png',
  },
  {
    id: 'cliffShade', label: msg('settings-graphics:sprite.cliffShade.label'), bit: 4, enabled: true,
    before: 'environment-sprites/cliffShade-before.png', after: 'environment-sprites/cliffShade-after.png',
  },
  {
    id: 'doorPosts', label: msg('settings-graphics:sprite.doorPosts.label'), bit: 8, enabled: true,
    before: 'environment-sprites/doorPosts-before.png', after: 'environment-sprites/doorPosts-after.png',
  },
  {
    id: 'animatedBush', label: msg('settings-graphics:sprite.animatedBush.label'), bit: 16, enabled: false,
    before: 'environment-sprites/animatedBush-before.png', after: 'environment-sprites/animatedBush-after.gif',
  },
  {
    id: 'slidingTrap', label: msg('settings-graphics:sprite.slidingTrap.label'), bit: 0, enabled: true,
    before: 'environment-sprites/slidingTrap-before.png', after: 'environment-sprites/slidingTrap-after.png',
  },
] as const;

export { ENVIRONMENT_SPRITES };
