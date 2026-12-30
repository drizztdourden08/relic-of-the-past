/* @layer bridge-wasm @kind logic */
import { getMasterAudioTarget } from '../../audio-volume';
import { weatherNow } from '../weather-now';
import { bedsOn } from './beds-on';
import { playThunder } from './play-thunder';
import { BED_LEVEL, BED_OF, BEDS, SWELL_SECONDS, UNDER_OWN_BED } from './rain-sound.constants';
import type { RainNodes, RainSound } from './rain-sound.type';
import { stopBeds } from './stop-beds';
import { thunderLevel } from './thunder-level';

const createRainSound = (): RainSound => {
  const now: { nodes: RainNodes | null; lastRound: number } = { nodes: null, lastRound: -1 };

  const stop = (): void => {
    stopBeds(now.nodes);
    now.nodes = null;
  };

  const roll = (target: AudioNode, context: AudioContext, effects: number): void => {
    const state = weatherNow.latest(), level = thunderLevel(state), round = state.shower.bolt?.round ?? now.lastRound;
    if (level <= 0 || round === now.lastRound) return;
    now.lastRound = round;
    playThunder(context, target, level * effects);
  };

  return {
    stop,
    follow: ({ ambient, effects }) => {
      const { shower, place, hasOwnBed } = weatherNow.latest(), heard = BED_OF[place], target = getMasterAudioTarget();
      if (!target || shower.rain <= 0) {
        stop();
        return;
      }
      const { beds } = now.nodes = bedsOn(now.nodes, target, heard), level = shower.rain * BED_LEVEL * ambient * (hasOwnBed ? UNDER_OWN_BED : 1);
      for (const bed of BEDS) beds[bed]?.gain.gain.setTargetAtTime(bed === heard ? level : 0, target.ctx.currentTime, SWELL_SECONDS);
      roll(target.node, target.ctx, effects);
    },
  };
};

export { createRainSound };
