/* @layer packages @kind logic */
import type { RaceLobbyState } from '../port/race-session.type';
import type { StandInCtx } from './stand-in.type';

const emit = (ctx: StandInCtx, patch: Partial<RaceLobbyState>): void => {
  ctx.state = { ...ctx.state, ...patch };
  for (const listener of [...ctx.listeners]) listener(patch, ctx.state);
};

export { emit };
