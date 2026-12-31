/* @layer packages @kind types */
import type { FindingProblem } from '@rotp/mods';

type JsonReason = Extract<FindingProblem, { kind: 'json-syntax' }>['reason'];

export type { JsonReason };
