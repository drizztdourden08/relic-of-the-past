/* @layer renderer-app @kind logic */
import { wasmHostBirdAsked, wasmHostBirdChoose } from '@rotp/game-core';
import type { FlyRun } from './fly.type';

const landOnHostMap = ({ landing, world }: FlyRun): boolean => wasmHostBirdAsked() && wasmHostBirdChoose(landing, world);

export { landOnHostMap };
