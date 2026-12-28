/* @layer renderer-app @kind types */
import type { joinFromForm } from '@drizztdourden08/brock-randomizer/renderer';

type JoinOutcome = Awaited<ReturnType<typeof joinFromForm>>;

type ReportJoin = (fraction: number) => void;

type StartJoin = (onProgress: ReportJoin) => Promise<JoinOutcome>;

export type { JoinOutcome, ReportJoin, StartJoin };
