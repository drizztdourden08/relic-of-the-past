/* @layer shared-game @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Message } from '@drizztdourden08/brock-core/i18n';
import { AP_WORLD_VERSION } from './ap-game';
import { RELEASE_OF_WORLD } from './world-release.constants';

const numbersOf = (version: string): number[] => version.split('.').map(Number);

const isNewer = (version: string, than: string): boolean => {
  const base = numbersOf(than);
  const steps = numbersOf(version).map((value, index) => value - (base[index] ?? 0));
  return (steps.find((step) => step !== 0) ?? 0) > 0;
};

const worldVersionMessage = (world: string): Message => {
  const versions = { world, app: AP_WORLD_VERSION };
  if (isNewer(world, AP_WORLD_VERSION)) return msg('randomizer-rotp:notice.refused.world-newer', versions);
  const release = RELEASE_OF_WORLD[world];
  if (release === undefined) return msg('randomizer-rotp:notice.refused.world-older', versions);
  return msg('randomizer-rotp:notice.refused.world-older-release', { ...versions, release });
};

export { worldVersionMessage };
