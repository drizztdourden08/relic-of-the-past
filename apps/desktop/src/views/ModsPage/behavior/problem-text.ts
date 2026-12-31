/* @layer renderer-components @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Text } from '@drizztdourden08/brock-core/i18n';
import type { ModProblem } from '@rotp/mods';

const problemText = (problem: ModProblem): Text => {
  if (problem.kind === 'no-manifest') return msg('mods:problem.no-manifest');
  if (problem.kind === 'full-access') return msg('mods:problem.full-access');
  if (problem.kind === 'bad-field') return msg('mods:problem.bad-field', { field: problem.field, detail: problem.detail });
  return msg(`mods:problem.${problem.kind}`, { detail: problem.detail });
};

export { problemText };
