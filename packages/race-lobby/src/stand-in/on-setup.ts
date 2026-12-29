/* @layer packages @kind logic */
import type { PlayServerMessage, SharedSetup } from '@drizztdourden08/archipelia-lobby-protocol';
import type { RaceSetupCheck } from '../port/race-session.type';
import { downloadSetup } from './carry-setup';
import { emit } from './emit';
import type { StandInCtx } from './stand-in.type';

const checked = async (ctx: StandInCtx, setup: SharedSetup): Promise<RaceSetupCheck> => {
  const { checkSetup } = ctx.deps;
  const own = ctx.config.setupData;
  const data = own ?? (setup.data === undefined ? null : await downloadSetup(ctx, setup.data.fileId));
  const problem = await checkSetup?.(setup, data) ?? null;
  return problem === null ? { status: 'ok' } : { status: 'failed', problem };
};

const onSetup = (ctx: StandInCtx, { setup }: Extract<PlayServerMessage, { type: 'lobby.setup' }>): void => {
  emit(ctx, { setup, setupCheck: { status: 'checking' } });
  void checked(ctx, setup).then((setupCheck) => {
    if (ctx.state.setup === setup) emit(ctx, { setupCheck });
  });
};

export { onSetup };
