/* @layer renderer-lib @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Message } from '@drizztdourden08/brock-core/i18n';
import type { SpritePackProblem } from '@rotp/packs';

const SPRITE_PROBLEM_TEXT: Record<SpritePackProblem, (detail: string) => Message> = {
  'too-large': () => msg('sprite-packs:problem.too-large'),
  'not-a-pack': () => msg('sprite-packs:problem.not-a-pack'),
  damaged: () => msg('sprite-packs:problem.damaged'),
  newer: () => msg('sprite-packs:problem.newer'),
  'bad-manifest': () => msg('sprite-packs:problem.bad-manifest'),
  'bad-file': (detail) => msg('sprite-packs:problem.bad-file', { detail }),
  'bad-picture': (detail) => msg('sprite-packs:problem.bad-picture', { detail }),
  unsafe: (detail) => msg('sprite-packs:problem.unsafe', { detail }),
  missing: () => msg('sprite-packs:problem.missing'),
};

export { SPRITE_PROBLEM_TEXT };
