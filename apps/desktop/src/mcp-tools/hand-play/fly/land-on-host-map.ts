/* @layer renderer-app @kind logic */
import { wasmHostBirdAsked, wasmHostBirdChoose } from '@rotp/game-core';
import type { FlyRun } from './fly.type';

const landOnHostMap = ({ landing }: FlyRun): boolean => wasmHostBirdAsked() && wasmHostBirdChoose(landing);

export { landOnHostMap };
