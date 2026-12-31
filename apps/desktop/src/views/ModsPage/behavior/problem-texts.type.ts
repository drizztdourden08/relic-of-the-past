/* @layer renderer-components @kind types */
import type { Text } from '@drizztdourden08/brock-core/i18n';
import type { ModProblem } from '@rotp/mods';

type ProblemTexts = { readonly [Kind in ModProblem['kind']]: (problem: Extract<ModProblem, { kind: Kind }>) => Text };

export type { ProblemTexts };
