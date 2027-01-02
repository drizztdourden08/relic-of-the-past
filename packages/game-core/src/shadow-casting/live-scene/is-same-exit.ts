/* @layer bridge-wasm @kind logic */
import type { ExitOrder } from './create-exit-ahead.type';
import type { LiveFrame } from './live-scene.type';

const isSameExit = (exit: ExitOrder, { core, project }: LiveFrame, area: number, isJoined: boolean): boolean => {
  const isSameLand = exit.order.project === project && exit.order.area === area && exit.isJoined === isJoined;
  return isSameLand && exit.room === core.room?.index && exit.stage === core.stage;
};

export { isSameExit };
