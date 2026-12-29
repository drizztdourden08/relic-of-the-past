/* @layer renderer-app @kind logic */
import type { Placement } from '@rotp/randomizer';
import type { ProfileRandomizerConfig } from '@app/profiles/types';
import { rollPlacement } from './roll-placement';

const waitForInput = (): Promise<void> => new Promise((resolve) => { setTimeout(resolve, 0); });

const rollLocalSeed = async (config: ProfileRandomizerConfig, signal?: AbortSignal): Promise<Placement> => {
  await waitForInput();
  signal?.throwIfAborted();
  const placement = rollPlacement(config);
  await waitForInput();
  signal?.throwIfAborted();
  return placement;
};

export { rollLocalSeed };
