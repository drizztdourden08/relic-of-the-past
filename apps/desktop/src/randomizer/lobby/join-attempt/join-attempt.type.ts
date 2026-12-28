/* @layer renderer-app @kind types */
import type { joinFromForm } from '@drizztdourden08/brock-randomizer/renderer';

type JoinOutcome = Awaited<ReturnType<typeof joinFromForm>>;

type StartJoin = (signal: AbortSignal) => Promise<JoinOutcome>;

export type { JoinOutcome, StartJoin };
