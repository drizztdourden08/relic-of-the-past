/* @layer renderer-lib @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Message } from '@drizztdourden08/brock-core/i18n';
import type { HudPackProblem } from '@rotp/packs';

const HUD_PROBLEM_TEXT: Record<HudPackProblem, (detail: string) => Message> = {
  'too-large': () => msg('hud-editor:packs.problem.too-large'),
  'not-a-pack': () => msg('hud-editor:packs.problem.not-a-pack'),
  damaged: () => msg('hud-editor:packs.problem.damaged'),
  newer: () => msg('hud-editor:packs.problem.newer'),
  'bad-manifest': () => msg('hud-editor:packs.problem.bad-manifest'),
  'bad-file': (detail) => msg('hud-editor:packs.problem.bad-file', { detail }),
  'bad-picture': (detail) => msg('hud-editor:packs.problem.bad-picture', { detail }),
  unsafe: (detail) => msg('hud-editor:packs.problem.unsafe', { detail }),
  'bad-layout': (detail) => msg('hud-editor:packs.problem.bad-layout', { detail }),
  'notices-missing': () => msg('hud-editor:packs.problem.notices-missing'),
  missing: () => msg('hud-editor:packs.problem.missing'),
};

export { HUD_PROBLEM_TEXT };
