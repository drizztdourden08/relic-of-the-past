/* @layer renderer-app @kind types */
import type { Text } from '@drizztdourden08/brock-core/i18n';
import type { FindingProblem, ModProblem } from '@rotp/mods';

type OwnFinding = Exclude<FindingProblem, ModProblem>;

type FindingTexts = { readonly [Kind in OwnFinding['kind']]: (problem: Extract<OwnFinding, { kind: Kind }>) => Text };

export type { FindingTexts, OwnFinding };
