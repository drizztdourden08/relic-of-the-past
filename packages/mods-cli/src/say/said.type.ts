/* @layer packages @kind types */
import type { FindingProblem } from '@rotp/mods';

interface Said { wrong: string; write: string }

type ProblemKind = FindingProblem['kind'];

type ProblemOf<K extends ProblemKind> = Extract<FindingProblem, { kind: K }>;

type Sayers<K extends ProblemKind> = { readonly [One in K]: (problem: ProblemOf<One>) => Said };

export type { ProblemKind, ProblemOf, Said, Sayers };
