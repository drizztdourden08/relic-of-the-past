/* @layer renderer-lib @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Message } from '@drizztdourden08/brock-core/i18n';
import type { NamesPackProblem } from '@rotp/languages';

const PROBLEM_TEXT: Record<Exclude<NamesPackProblem, 'mistake'>, Message> = {
  'not-a-pack': msg('data-manager:names-packs.error.not-a-pack'),
  damaged: msg('data-manager:names-packs.error.damaged'),
  'too-large': msg('data-manager:names-packs.error.too-large'),
  newer: msg('data-manager:names-packs.error.newer'),
  'built-in': msg('data-manager:names-packs.error.built-in'),
};

export { PROBLEM_TEXT };
