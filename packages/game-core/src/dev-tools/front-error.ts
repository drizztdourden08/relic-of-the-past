/* @layer bridge-wasm @kind logic */
import { FRONT_REFUSALS, NO_SUCH_CHEST, TELEPORT_CODE } from './dev-tools.constants';
import type { FrontRefusal, TeleportReport } from './dev-tools.type';

const isFrontRefusal = (reason: string | null): reason is FrontRefusal => reason !== null && reason in FRONT_REFUSALS;

const frontError = (label: string, isChest: boolean, { code, reason, advice }: TeleportReport): string => {
  if (isFrontRefusal(reason)) return `${label} ${FRONT_REFUSALS[reason]}`;
  if (isChest && code === TELEPORT_CODE.badArgument) return `${label} ${NO_SUCH_CHEST}`;
  return `no free spot touches ${label}: ${advice}`;
};

export { frontError };
