/* @layer shared-run @kind logic */
import type { RaceMismatch, RaceSetup, RaceSurroundings } from './race-setup.type';

const raceMismatch = (setup: RaceSetup, here: RaceSurroundings): RaceMismatch[] => {
  const rolled = here.placement;
  return [
    ...(setup.app === here.app ? [] : ['app' as const]),
    ...(setup.romSha1 === here.romSha1 ? [] : ['rom' as const]),
    ...(rolled === undefined || setup.placement === rolled ? [] : ['placement' as const]),
  ];
};

export { raceMismatch };
